/**
 * Body of the email Avery receives when someone uses the contact form
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";




// ---------------------------------
// Types
// ---------------------------------

type EmailTemplateProps = {
  fullName: string;
  email: string;
  message: string;
};




// ---------------------------------
// EmailTemplate
// ---------------------------------

/**
 * Sender's name, their email, and their message
 */
export function EmailTemplate({ fullName, email, message }: EmailTemplateProps) {
  return (
    <div>
      <h1>From: {fullName}</h1>
      <p>{email} sent you a message through your portfolio site</p>
      <blockquote>{message}</blockquote>
    </div>
  );
}