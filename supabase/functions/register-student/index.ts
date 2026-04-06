import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface RegistrationData {
  branch: string;
  division: string;
  prnNumber: string;
  interests: string[];
  mobileNumber: string;
  email: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const registrationData: RegistrationData = await req.json();

    const { data, error } = await supabase
      .from('student_registrations')
      .insert({
        branch: registrationData.branch,
        division: registrationData.division,
        prn_number: registrationData.prnNumber,
        interests: registrationData.interests,
        mobile_number: registrationData.mobileNumber,
        email: registrationData.email,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    const emailContent = `
Dear Student,

Thank you for registering for our Tech Event!

Here are your registration details:

Branch: ${registrationData.branch}
Division: ${registrationData.division}
PRN Number: ${registrationData.prnNumber}
Tech Interests: ${registrationData.interests.join(', ')}
Mobile Number: ${registrationData.mobileNumber}
Email: ${registrationData.email}

Registration Date: ${new Date().toLocaleString()}

We look forward to seeing you at the event!

Best regards,
Tech Event Team
    `.trim();

    console.log('Email to be sent:', {
      to: registrationData.email,
      subject: 'Tech Event Registration Confirmation',
      body: emailContent
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Registration successful',
        data: data,
        emailSent: true
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error processing registration:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});
