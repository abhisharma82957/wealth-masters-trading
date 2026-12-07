
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'crypto';

export const runtime = 'nodejs';

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
];

// Gmail SMTP Configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

// HTML escape helper
function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    })[char]);
}

// Cloudinary Upload Function
async function uploadToCloudinary(file) {
    const buffer = Buffer.from(await file.arrayBuffer());

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'investor-kyc',
                public_id: randomUUID(),
                resource_type: 'auto',
                type: 'authenticated',
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        uploadStream.end(buffer);
    });
}

export async function POST(request) {
    let uploadedPublicId = null;
    let uploadedResourceType = null;

    try {
        const formData = await request.formData();

        // Form Fields
        const name = formData.get('name')?.trim();
        const fatherName = formData.get('fatherName')?.trim();
        const dob = formData.get('dob');
        const countryCode = formData.get('countryCode');
        const mobile = formData.get('mobile');
        const email = formData.get('email')?.trim();
        const residence = formData.get('residence')?.trim();
        const occupation = formData.get('occupation')?.trim();
        const employment = formData.get('employment');
        const annualIncome = formData.get('annualIncome')?.trim();
        const proposedAmount = formData.get('proposedAmount');
        const address = formData.get('address')?.trim();
        const consent = formData.get('consent');

        const file = formData.get('identityDocument');

        // Required Field Validation
        if (
            !name ||
            !fatherName ||
            !dob ||
            !countryCode ||
            !mobile ||
            !email ||
            !residence ||
            !occupation ||
            !employment ||
            !annualIncome ||
            !proposedAmount ||
            !address ||
            consent !== 'on'
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Please fill all required fields.',
                },
                { status: 400 }
            );
        }

        // Mobile and Email Validation
        if (
            !/^\d{6,15}$/.test(mobile) ||
            !/^\d{1,4}$/.test(countryCode) ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Invalid mobile number or email.',
                },
                { status: 400 }
            );
        }

        // Investment Amount Validation
        if (
            !Number.isFinite(Number(proposedAmount)) ||
            Number(proposedAmount) < 500
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Minimum investment amount is 500 USDT.',
                },
                { status: 400 }
            );
        }

        // Optional Document Upload
        let documentInfo = null;

        if (
            file &&
            typeof file.arrayBuffer === 'function' &&
            file.size > 0
        ) {

            // File Type Validation
            if (!ALLOWED_TYPES.includes(file.type)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: 'Only PDF, JPG and PNG files are allowed.',
                    },
                    { status: 400 }
                );
            }

            // File Size Validation
            if (file.size > MAX_FILE_SIZE) {
                return NextResponse.json(
                    {
                        success: false,
                        message: 'Maximum document size is 5MB.',
                    },
                    { status: 400 }
                );
            }

            // Upload to Cloudinary
            const uploaded = await uploadToCloudinary(file);

            uploadedPublicId = uploaded.public_id;
            uploadedResourceType = uploaded.resource_type;

            // Generate Secure Download URL
            const expiresAt = Math.floor(Date.now() / 1000) + 3600;

            const downloadUrl = cloudinary.utils.private_download_url(
                uploaded.public_id,
                uploaded.format,
                {
                    resource_type: uploaded.resource_type,
                    type: 'authenticated',
                    expires_at: expiresAt,
                    attachment: true,
                }
            );

            documentInfo = {
                fileName: file.name,
                publicId: uploaded.public_id,
                resourceType: uploaded.resource_type,
                format: uploaded.format,
                downloadUrl,
                expiresAt,
            };
        }

        // Escape User Input for HTML Email
        const safe = {
            name: escapeHtml(name),
            fatherName: escapeHtml(fatherName),
            dob: escapeHtml(dob),
            mobile: escapeHtml(mobile),
            countryCode: escapeHtml(countryCode),
            email: escapeHtml(email),
            residence: escapeHtml(residence),
            occupation: escapeHtml(occupation),
            employment: escapeHtml(employment),
            annualIncome: escapeHtml(annualIncome),
            proposedAmount: escapeHtml(proposedAmount),
            address: escapeHtml(address),
        };

        // Plain Text Email
        const message = `
NEW INVESTMENT ENQUIRY

PERSONAL DETAILS
-------------------------
Full Name: ${name}
Father's Name: ${fatherName}
Date of Birth: ${dob}

CONTACT DETAILS
-------------------------
Mobile: +${countryCode} ${mobile}
Email: ${email}
Residence: ${residence}
Address: ${address}

PROFESSIONAL DETAILS
-------------------------
Occupation: ${occupation}
Employment Status: ${employment}
Annual Income: ${annualIncome}

INVESTMENT DETAILS
-------------------------
Proposed Investment: ${proposedAmount} USDT

IDENTITY DOCUMENT
-------------------------
File Name: ${documentInfo?.fileName || 'Not uploaded'}
Cloudinary Public ID: ${documentInfo?.publicId || 'Not uploaded'}

Download Link:
${documentInfo?.downloadUrl || 'No document uploaded'}

Document download link expires after 1 hour.
`;

        // HTML Email
        const html = `
        <!DOCTYPE html>
        <html>
        <body style="font-family:Arial,sans-serif;background:#f5f5f5;padding:20px;">

            <div style="
                max-width:650px;
                margin:auto;
                background:#ffffff;
                padding:25px;
                border-radius:10px;
                color:#222;
            ">

                <h2 style="color:#166534;">
                    New Investment Enquiry
                </h2>

                <hr/>

                <h3>Personal Details</h3>

                <p>
                    <b>Full Name:</b> ${safe.name}<br/>
                    <b>Father's Name:</b> ${safe.fatherName}<br/>
                    <b>Date of Birth:</b> ${safe.dob}
                </p>

                <h3>Contact Details</h3>

                <p>
                    <b>Mobile:</b> +${safe.countryCode} ${safe.mobile}<br/>
                    <b>Email:</b> ${safe.email}<br/>
                    <b>Residence:</b> ${safe.residence}<br/>
                    <b>Address:</b> ${safe.address}
                </p>

                <h3>Professional Details</h3>

                <p>
                    <b>Occupation:</b> ${safe.occupation}<br/>
                    <b>Employment:</b> ${safe.employment}<br/>
                    <b>Annual Income:</b> ${safe.annualIncome}
                </p>

                <h3>Investment Details</h3>

                <p>
                    <b>Proposed Amount:</b> ${safe.proposedAmount} USDT
                </p>

                <hr/>

                <h3>Identity Document</h3>

                ${
                    documentInfo
                        ? `
                            <p>
                                <b>File:</b> ${escapeHtml(documentInfo.fileName)}
                            </p>

                            <a
                                href="${escapeHtml(documentInfo.downloadUrl)}"
                                style="
                                    display:inline-block;
                                    padding:13px 22px;
                                    background:#166534;
                                    color:#ffffff;
                                    text-decoration:none;
                                    border-radius:6px;
                                    font-weight:bold;
                                "
                            >
                                Download Identity Document
                            </a>

                            <p style="font-size:12px;color:#777;">
                                Secure download link expires after 1 hour.
                            </p>

                            <p style="font-size:12px;color:#777;">
                                Cloudinary ID:
                                ${escapeHtml(documentInfo.publicId)}
                            </p>
                        `
                        : `
                            <p>No identity document uploaded.</p>
                        `
                }

                <hr/>

                <p style="font-size:12px;color:#888;">
                    This is an automatically generated investor enquiry.
                </p>

            </div>

        </body>
        </html>
        `;

        // Send Email Through Gmail
        await transporter.sendMail({
            from: `"Investor Enquiry" <${process.env.SMTP_USER}>`,
            to: process.env.RECEIVER_EMAIL,
            replyTo: email,
            subject: `New Investment Enquiry - ${name}`,
            text: message,
            html,
        });

        return NextResponse.json(
            {
                success: true,
                message: 'Your investment enquiry has been submitted successfully.',
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Investor enquiry error:', error);

        // Delete uploaded document if email sending fails
        if (uploadedPublicId && uploadedResourceType) {
            try {
                await cloudinary.uploader.destroy(
                    uploadedPublicId,
                    {
                        resource_type: uploadedResourceType,
                        type: 'authenticated',
                        invalidate: true,
                    }
                );
            } catch (deleteError) {
                console.error(
                    'Cloudinary cleanup error:',
                    deleteError
                );
            }
        }

        return NextResponse.json(
            {
                success: false,
                message: 'Something went wrong. Please try again later.',
            },
            { status: 500 }
        );
    }
}
