import React from 'react';
import site from './site.config';

// The fonts, the stylesheet and every other head line the pages share
const DocumentHead = () => (
<>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Courier+Prime:wght@400;700&family=Libre+Franklin:wght@400;600;700;800&family=Stardos+Stencil:wght@700&display=swap" />

<link rel="stylesheet" href="/assets/css/styles.css" />
<link rel="preload" href="/assets/js/main.js" as="script" />
</>
);

// The services' scripts, after the app
const ServiceScripts = () => (
<>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#862612" data-button-text-color="#FFFFFF"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
);

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents, setPostBodyComponents }) => {
  setHtmlAttributes({ lang: 'en' });
  setHeadComponents([<DocumentHead key="document-head" />]);
  setPostBodyComponents([<ServiceScripts key="service-scripts" />]);
};
