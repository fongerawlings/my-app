import emailjs from '@emailjs/browser';

// EmailJS configuration
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
};

// Initialize EmailJS
export const initEmailJS = () => {
  if (EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }
};

// Send email function
export const sendEmail = async (templateParams: {
  to_email: string;
  from_name: string;
  message: string;
  subject?: string;
}) => {
  try {
    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    );
    
    return {
      success: true,
      message: 'Email sent successfully!',
      response
    };
  } catch (error) {
    console.error('Email sending failed:', error);
    return {
      success: false,
      message: 'Failed to send email. Please try again.',
      error
    };
  }
};

// Newsletter subscription function
export const subscribeNewsletter = async (email: string) => {
  try {
    const templateParams = {
      to_email: 'your-email@example.com', // Replace with your email
      from_name: 'Newsletter Subscription',
      message: `New newsletter subscription from: ${email}`,
      subject: 'New Newsletter Subscription'
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    );
    
    return {
      success: true,
      message: 'Successfully subscribed to newsletter!',
      response
    };
  } catch (error) {
    console.error('Newsletter subscription failed:', error);
    return {
      success: false,
      message: 'Failed to subscribe. Please try again.',
      error
    };
  }
};
