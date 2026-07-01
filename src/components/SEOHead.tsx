import React from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

const SEOHead: React.FC<SEOProps> = ({
  title = '价值投资启蒙导师 — AI 驱动的投资学习平台',
  description = '装载45本投资经典著作的AI导师，陪你在案例中磨砺眼光，在对话中建立穿越周期的投资体系。',
  url = 'https://invest-v3.pages.dev',
  image,
}) => {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
};

export default SEOHead;