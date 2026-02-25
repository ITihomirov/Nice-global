import ContactHeader from './components/ContactHeader';
import ContactFooter from './components/ContactFooter';
import NotFoundSection from './components/elements/404-section';
import React from 'react';

export default function NotFound(){
    return(
        <main>
        <ContactHeader logoUrl="/white-logo.svg" headerClass="contact-header" />
        <NotFoundSection/>
        <ContactFooter/>
        </main>
    )
}