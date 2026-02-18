import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with SMS service if consent is given
    // 4. Send confirmation email to user

    // For now, we'll just log and return success
    console.log('Contact form submission:', {
      timestamp: new Date().toISOString(),
      ...body,
    })

    // Example: You could send an email here
    // await sendEmail({
    //   to: 'info@chieflands.com',
    //   subject: 'New Contact Form Submission',
    //   body: formatContactEmail(body)
    // })

    // If SMS consent is given, you would store this for SMS service
    if (body.smsConsent) {
      console.log(`SMS consent granted for: ${body.phone}`)
      // Store SMS consent in database
      // Integrate with SMS service (Twilio, etc.)
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your inquiry has been received. We will contact you soon.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
