import { Scale, CheckCircle2, FileText, AlertCircle, Globe2, ShieldCheck, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSeoMeta } from '../seo/SeoMeta';
import FormattedContent from '../common/FormattedContent';

export default function TermsOfServiceView() {
  const { websiteContent, setActiveTab, triggerNavigation } = useApp();

  useSeoMeta({
    title: 'Terms of Service — Platform Usage & Legal Agreement',
    description:
      'Review the GsmScope Terms of Service governing access to GsmScope.com, including articles, smartphone specifications, reviews, comparisons, news, and tools.',
    type: 'website',
    canonicalPath: '/?tab=terms',
  });

  const navigateToTab = (tab: 'contact' | 'privacy') => {
    triggerNavigation(() => {
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6 animate-fadeIn pb-16">
      {/* Page Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold uppercase">
          <Scale className="w-4 h-4" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-['Space_Grotesk'] tracking-tight">
          Terms of Service
        </h1>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {websiteContent?.termsOfServiceContent && websiteContent.termsOfServiceContent.trim() && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <FormattedContent content={websiteContent.termsOfServiceContent} />
          </div>
        )}

        {/* Introduction */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <p>
            Welcome to <strong>GsmScope.com</strong>. By accessing or using our website, you agree to comply with and be bound by the Terms of Service outlined on this page. Please read these terms carefully before using our website.
          </p>
          <p>
            These Terms of Service govern your access to and use of GsmScope.com, including all articles, smartphone specifications, reviews, comparisons, news, features, tools, and other services provided through the website (collectively referred to as the &ldquo;Website&rdquo; or &ldquo;Services&rdquo;).
          </p>
          <p>
            By visiting, browsing, or using GsmScope.com, you acknowledge that you have read, understood, and agreed to these Terms. If you do not agree with any part of these Terms, please discontinue using our Website.
          </p>
          <p>
            In these Terms, &ldquo;GsmScope,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo; refers to the operators of GsmScope.com, while &ldquo;you&rdquo; or &ldquo;your&rdquo; refers to any individual accessing or using our Website.
          </p>
        </div>

        {/* 1. Eligibility */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>1. Eligibility</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> You must be at least eighteen (18) years old, or the age of legal majority in your jurisdiction, whichever is higher, to use our Website. If you are below the required age, you should not use our Services without appropriate parental or guardian consent where permitted by law.
            </p>
            <p>
              <strong>b.</strong> By using GsmScope, you confirm that you have the legal capacity to agree to these Terms and that your use of the Website complies with applicable laws and regulations.
            </p>
            <p>
              <strong>c.</strong> Access to our Website is not permitted where prohibited by applicable law.
            </p>
          </div>
        </section>

        {/* 2. Grant of Use */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>2. Grant of Use</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> GsmScope grants you a limited, non-exclusive, non-transferable, and revocable right to access and use the Website and its available content and features for personal, informational, and lawful purposes.
            </p>
            <p>
              <strong>b.</strong> You may browse our articles, read smartphone specifications, explore product comparisons, view reviews, and access other publicly available information on the Website.
            </p>
            <p>
              <strong>c.</strong> You may not reproduce, redistribute, commercially exploit, or republish our original content without prior written permission, except where permitted by applicable copyright laws.
            </p>
            <p>
              <strong>d.</strong> We reserve the right to restrict, suspend, or terminate access to any part of our Website where necessary to protect our services, enforce these Terms, or comply with applicable laws.
            </p>
          </div>
        </section>

        {/* 3. Intellectual Property Rights */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>3. Intellectual Property Rights</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> Unless otherwise stated, all original content published on GsmScope, including articles, reviews, written descriptions, graphics, website design, logos, illustrations, images, and other materials, is owned by or licensed to GsmScope.
            </p>
            <p>
              <strong>b.</strong> Our original materials are protected by applicable copyright, trademark, and intellectual property laws.
            </p>
            <p>
              <strong>c.</strong> You may not copy, reproduce, modify, republish, distribute, sell, or commercially exploit our original content without obtaining prior written permission from GsmScope.
            </p>
            <p>
              <strong>d.</strong> You may share links to our articles and pages, provided that such sharing does not misrepresent our content, imply unauthorized endorsement, or violate applicable laws.
            </p>
            <p>
              <strong>e.</strong> Smartphone brands, product names, logos, trademarks, and other third-party intellectual property mentioned or displayed on GsmScope remain the property of their respective owners.
            </p>
            <p>
              <strong>f.</strong> Their appearance on our Website does not imply any ownership, sponsorship, partnership, or official affiliation with GsmScope unless expressly stated.
            </p>
          </div>
        </section>

        {/* 4. Website Content and Accuracy */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>4. Website Content and Accuracy</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> GsmScope provides information about smartphones, mobile devices, consumer technology, product specifications, reviews, comparisons, industry developments, and related topics.
            </p>
            <p>
              <strong>b.</strong> We make reasonable efforts to ensure that the information published on our Website is accurate, relevant, and up to date. However, smartphone specifications, prices, availability, software information, and other product details may change over time.
            </p>
            <p>
              <strong>c.</strong> Product specifications and technical information are generally obtained from manufacturers, official product announcements, trusted sources, and other publicly available information.
            </p>
            <p>
              <strong>d.</strong> Although we strive for accuracy, we do not guarantee that all information on the Website will always be complete, current, or error-free.
            </p>
            <p>
              <strong>e.</strong> Manufacturers may release different versions of the same device depending on the market or region. As a result, specifications, features, supported networks, and availability may vary.
            </p>
            <p>
              <strong>f.</strong> Prices displayed on GsmScope are provided for informational purposes and may change depending on the retailer, location, currency, and market conditions.
            </p>
            <p>
              <strong>g.</strong> We reserve the right to correct, update, modify, or remove any information or content on our Website without prior notice.
            </p>
            <p>
              <strong>h.</strong> You are encouraged to verify important product information directly with the manufacturer, authorized retailer, or relevant service provider before making a purchase decision.
            </p>
          </div>
        </section>

        {/* 5. Reviews, Opinions, and Comparisons */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>5. Reviews, Opinions, and Comparisons</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> Reviews, opinions, recommendations, and product comparisons published on GsmScope are provided for general informational purposes.
            </p>
            <p>
              <strong>b.</strong> Our reviews and opinions reflect our editorial assessments and available information at the time of publication.
            </p>
            <p>
              <strong>c.</strong> Product comparisons are intended to help readers understand differences between devices and should not be considered absolute or definitive purchasing advice.
            </p>
            <p>
              <strong>d.</strong> Individual experiences with smartphones and other technology products may differ depending on usage patterns, software versions, environmental conditions, and personal preferences.
            </p>
            <p>
              <strong>e.</strong> GsmScope does not guarantee that any particular product will meet your expectations or requirements.
            </p>
            <p>
              <strong>f.</strong> You are responsible for conducting your own research and making independent purchasing decisions.
            </p>
          </div>
        </section>

        {/* 6. User Conduct */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>6. User Conduct</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> By accessing and using GsmScope, you agree to use the Website responsibly and in accordance with these Terms and applicable laws.
            </p>
            <p>
              <strong>b.</strong> If our Website provides comments, contact forms, submissions, or other interactive features, you agree not to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>Post unlawful, abusive, defamatory, threatening, hateful, or misleading content.</li>
              <li>Publish spam, unsolicited advertisements, or promotional materials without authorization.</li>
              <li>Impersonate another person, organization, or business.</li>
              <li>Upload or distribute malicious software, viruses, or harmful files.</li>
              <li>Infringe upon the copyright, trademark, privacy, or other rights of third parties.</li>
              <li>Use automated tools, bots, crawlers, or scraping software to collect Website content without our permission.</li>
              <li>Attempt to gain unauthorized access to our systems, servers, databases, or administrative features.</li>
              <li>Interfere with the security, performance, or normal operation of the Website.</li>
              <li>Use our content in a manner that misrepresents GsmScope or damages its reputation.</li>
            </ul>
            <p>
              <strong>c.</strong> We reserve the right to moderate, restrict, remove, or refuse any user-submitted material that violates these Terms or that we consider inappropriate.
            </p>
            <p>
              <strong>d.</strong> We may restrict access to users who repeatedly misuse our Website or violate these requirements.
            </p>
          </div>
        </section>

        {/* 7. User-Submitted Content */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>7. User-Submitted Content</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> Where GsmScope allows users to submit comments, messages, feedback, or other materials, you remain responsible for the content you provide.
            </p>
            <p>
              <strong>b.</strong> By submitting content to our Website, you confirm that you own the material or have obtained the necessary rights and permissions to share it.
            </p>
            <p>
              <strong>c.</strong> You agree not to submit material that infringes intellectual property rights, violates privacy rights, contains unlawful content, or otherwise breaches applicable laws.
            </p>
            <p>
              <strong>d.</strong> You grant GsmScope a non-exclusive, royalty-free license to display, reproduce, and use your submitted content as reasonably necessary to operate, maintain, and improve the Website and its interactive features.
            </p>
            <p>
              <strong>e.</strong> We do not claim ownership of content you submit, and we will not use your personal submissions for unrelated purposes beyond what is permitted by our Privacy Policy and applicable law.
            </p>
            <p>
              <strong>f.</strong> We reserve the right to remove or restrict submitted content at our discretion where necessary.
            </p>
          </div>
        </section>

        {/* 8. Third-Party Links and Services */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>8. Third-Party Links and Services</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> Our Website may contain links to third-party websites, manufacturers, retailers, online stores, technology platforms, and other external services.
            </p>
            <p>
              <strong>b.</strong> These links are provided for convenience and informational purposes.
            </p>
            <p>
              <strong>c.</strong> GsmScope does not own, operate, or control external websites and is not responsible for their content, availability, security, privacy practices, or terms of service.
            </p>
            <p>
              <strong>d.</strong> Visiting third-party websites through links on GsmScope is entirely at your own discretion and risk.
            </p>
            <p>
              <strong>e.</strong> We encourage you to review the privacy policies and terms of service of any third-party website you visit.
            </p>
            <p>
              <strong>f.</strong> The inclusion of an external link does not necessarily imply that GsmScope endorses or guarantees the products, services, or information provided by that third party.
            </p>
          </div>
        </section>

        {/* 9. Advertising and Affiliate Disclosure */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>9. Advertising and Affiliate Disclosure</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> GsmScope may display advertisements, sponsored content, promotional materials, and affiliate links to support the operation and maintenance of the Website.
            </p>
            <p>
              <strong>b.</strong> Advertisements may be provided by third-party advertising networks, including Google AdSense, or other advertising partners.
            </p>
            <p>
              <strong>c.</strong> We may earn a commission when you click certain affiliate links or make purchases through participating retailers or third-party platforms. This may come at no additional cost to you.
            </p>
            <p>
              <strong>d.</strong> Affiliate relationships and sponsored content will be disclosed where required by applicable laws and regulations.
            </p>
            <p>
              <strong>e.</strong> Advertising and affiliate partnerships do not automatically influence our editorial opinions, reviews, or product comparisons.
            </p>
            <p>
              <strong>f.</strong> GsmScope is not responsible for the products, services, transactions, or claims made by third-party advertisers and affiliate partners.
            </p>
            <p>
              <strong>g.</strong> Any purchase or transaction made through an external website is solely between you and the relevant retailer or service provider.
            </p>
          </div>
        </section>

        {/* 10. Privacy Policy */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>10. Privacy Policy</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> Your use of GsmScope is also governed by our{' '}
              <button
                type="button"
                onClick={() => navigateToTab('privacy')}
                className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium cursor-pointer"
              >
                Privacy Policy
              </button>
              , which explains how we collect, use, store, and protect information when you visit our Website.
            </p>
            <p>
              <strong>b.</strong> By using our Website, you acknowledge that you have read and understood our Privacy Policy.
            </p>
            <p>
              <strong>c.</strong> We may use cookies, analytics tools, advertising technologies, and other similar services to improve website performance, understand visitor activity, and support our operations, as described in our Privacy Policy.
            </p>
            <p>
              <strong>d.</strong> We may update our Privacy Policy from time to time to reflect changes in our practices, technology, or applicable legal requirements.
            </p>
            <p>
              <strong>e.</strong> We encourage you to review our Privacy Policy regularly.
            </p>
          </div>
        </section>

        {/* 11. Website Availability and Modifications */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>11. Website Availability and Modifications</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> We aim to keep GsmScope accessible and operational. However, we do not guarantee uninterrupted or continuous availability of the Website.
            </p>
            <p>
              <strong>b.</strong> Temporary interruptions may occur due to maintenance, technical issues, server problems, software updates, security concerns, or circumstances beyond our control.
            </p>
            <p>
              <strong>c.</strong> We reserve the right to modify, suspend, discontinue, or remove any part of the Website, including its features, content, and services, at any time.
            </p>
            <p>
              <strong>d.</strong> We may introduce new features, tools, or services or make changes to existing functionalities without prior notice.
            </p>
            <p>
              <strong>e.</strong> We shall not be held responsible for inconvenience or losses resulting from temporary service interruptions or modifications, to the extent permitted by applicable law.
            </p>
          </div>
        </section>

        {/* 12. Disclaimer of Warranties */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>12. Disclaimer of Warranties</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> GsmScope and all content and services provided through the Website are made available on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis, without warranties or guarantees of any kind, whether express, implied, or statutory, except where such exclusions are prohibited by applicable law.
            </p>
            <p>
              <strong>b.</strong> We do not guarantee that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>All published information will always be accurate, complete, or current.</li>
              <li>The Website will always be available, secure, or free from technical errors.</li>
              <li>All product specifications, prices, and availability information will remain unchanged.</li>
              <li>The Website will meet every user&rsquo;s expectations or requirements.</li>
              <li>Errors, inaccuracies, or technical issues will always be identified or corrected.</li>
            </ul>
            <p>
              <strong>c.</strong> Information published on GsmScope should not be considered professional, financial, legal, or technical advice.
            </p>
            <p>
              <strong>d.</strong> Any reliance you place on information obtained from our Website is entirely at your own discretion.
            </p>
            <p>
              <strong>e.</strong> You are encouraged to verify important information with the relevant manufacturer, retailer, or qualified professional before taking action.
            </p>
          </div>
        </section>

        {/* 13. Limitation of Liability */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Scale className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>13. Limitation of Liability</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> To the fullest extent permitted by applicable law, GsmScope, its operators, affiliates, employees, partners, and service providers shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from or related to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>Your access to or inability to use the Website.</li>
              <li>Errors, inaccuracies, or omissions in published content.</li>
              <li>Changes in smartphone specifications, prices, availability, or product features.</li>
              <li>Purchasing decisions made based on information published on GsmScope.</li>
              <li>Products, services, or transactions involving third-party retailers and advertisers.</li>
              <li>Temporary interruptions, technical failures, or security incidents affecting the Website.</li>
              <li>Your use of external links or third-party websites.</li>
            </ul>
            <p>
              <strong>b.</strong> GsmScope does not manufacture, sell, distribute, or provide warranties for smartphones and other products merely because they are reviewed, compared, or featured on our Website.
            </p>
            <p>
              <strong>c.</strong> Any product warranty, after-sales support, repair, or replacement obligation remains with the relevant manufacturer, seller, or service provider.
            </p>
            <p>
              <strong>d.</strong> Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited under applicable law.
            </p>
          </div>
        </section>

        {/* 14. Indemnification */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>14. Indemnification</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> You agree to indemnify and hold harmless GsmScope, its operators, affiliates, employees, partners, and service providers against reasonable claims, liabilities, damages, losses, costs, and expenses, including reasonable legal fees, arising from:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>Your violation of these Terms.</li>
              <li>Your misuse of the Website or its Services.</li>
              <li>Your infringement of intellectual property or other third-party rights.</li>
              <li>Your violation of applicable laws or regulations.</li>
              <li>Any unlawful or unauthorized material you submit or publish through our Website.</li>
            </ul>
            <p>
              <strong>b.</strong> This obligation shall apply to the extent permitted by applicable law.
            </p>
          </div>
        </section>

        {/* 15. Copyright Complaints */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>15. Copyright Complaints</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> GsmScope respects the intellectual property rights of content creators, publishers, photographers, manufacturers, and other rights holders.
            </p>
            <p>
              <strong>b.</strong> We do not knowingly intend to publish material that infringes the copyright or intellectual property rights of others.
            </p>
            <p>
              <strong>c.</strong> If you believe that any content published on GsmScope infringes your copyright or other intellectual property rights, you may contact us with a complaint.
            </p>
            <p>
              <strong>d.</strong> Your complaint should include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>Your full name and contact information.</li>
              <li>Identification of the copyrighted work or material.</li>
              <li>The URL of the content you believe infringes your rights.</li>
              <li>Evidence that you own the rights or are authorized to represent the rights holder.</li>
              <li>A statement explaining why you believe the use is unauthorized.</li>
              <li>A declaration that the information provided is accurate and submitted in good faith.</li>
            </ul>
            <p>
              <strong>e.</strong> We will review legitimate complaints and may remove, modify, or restrict access to the material where appropriate.
            </p>
            <p>
              <strong>f.</strong> We reserve the right to take further action against repeated or deliberate infringement.
            </p>
          </div>
        </section>

        {/* 16. Termination of Access */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>16. Termination of Access</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> We reserve the right to restrict, suspend, or terminate your access to GsmScope if you violate these Terms, misuse our Services, or engage in activities that may harm the Website or other users.
            </p>
            <p>
              <strong>b.</strong> We may also restrict access where necessary to comply with applicable laws, protect our systems, or maintain the security and integrity of the Website.
            </p>
            <p>
              <strong>c.</strong> Upon termination, your right to access the affected Services will immediately cease.
            </p>
            <p>
              <strong>d.</strong> Any provisions that by their nature should survive termination, including intellectual property rights, disclaimers, limitations of liability, and indemnification obligations, shall remain in effect.
            </p>
          </div>
        </section>

        {/* 17. Changes to These Terms */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>17. Changes to These Terms</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> We reserve the right to update, modify, or replace these Terms of Service at any time.
            </p>
            <p>
              <strong>b.</strong> Any changes will become effective when the revised Terms are published on this page, unless otherwise stated.
            </p>
            <p>
              <strong>c.</strong> We may update the &ldquo;Last Updated&rdquo; date to reflect significant changes.
            </p>
            <p>
              <strong>d.</strong> Your continued use of GsmScope after revised Terms are published constitutes your acceptance of the updated Terms, subject to applicable law.
            </p>
            <p>
              <strong>e.</strong> We encourage users to review this page periodically to stay informed about any changes.
            </p>
          </div>
        </section>

        {/* 18. Governing Law and Dispute Resolution */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Scale className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>18. Governing Law and Dispute Resolution</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a.</strong> These Terms shall be governed by and interpreted in accordance with the applicable laws of the jurisdiction in which GsmScope is legally operated.
            </p>
            <p>
              <strong>b.</strong> Any dispute arising from or relating to your use of GsmScope should, where possible, first be addressed through good-faith discussions between the parties.
            </p>
            <p>
              <strong>c.</strong> Where an amicable resolution cannot be reached, disputes shall be submitted to the competent courts with jurisdiction under applicable law.
            </p>
            <p>
              <strong>d.</strong> Nothing in this section limits any rights or remedies available to users under applicable consumer protection laws.
            </p>
          </div>
        </section>

        {/* 19. General Provisions */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>19. General Provisions</span>
          </h2>
          <div className="space-y-2.5">
            <p>
              <strong>a. Entire Agreement:</strong> These Terms of Service, together with our Privacy Policy and other applicable policies published on the Website, constitute the agreement governing your use of GsmScope.
            </p>
            <p>
              <strong>b. Severability:</strong> If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.
            </p>
            <p>
              <strong>c. No Waiver:</strong> Our failure to enforce any provision of these Terms shall not constitute a waiver of our right to enforce that provision in the future.
            </p>
            <p>
              <strong>d. Assignment:</strong> You may not transfer or assign your rights or obligations under these Terms without our prior written consent. We may transfer our rights and obligations where permitted by applicable law.
            </p>
            <p>
              <strong>e. Headings:</strong> Section headings are provided for convenience and do not affect the interpretation of these Terms.
            </p>
            <p>
              <strong>f. Electronic Communications:</strong> By using GsmScope, you agree that we may communicate with you electronically where appropriate and legally permitted.
            </p>
            <p>
              <strong>g. Language:</strong> These Terms are written in English. Where translations are provided, the English version shall prevail to the extent permitted by applicable law.
            </p>
          </div>
        </section>

        {/* 20. Contact Us */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>20. Contact Us</span>
          </h2>
          <p>
            If you have any questions, concerns, suggestions, or complaints regarding these Terms of Service or the operation of GsmScope, please contact us through our{' '}
            <button
              type="button"
              onClick={() => navigateToTab('contact')}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium cursor-pointer"
            >
              Contact Us
            </button>{' '}
            page or email us at:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs font-mono">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Email: </span>
              <a
                href="mailto:info@gsmscope.com"
                className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
              >
                info@gsmscope.com
              </a>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Website: </span>
              <a
                href="https://gsmscope.com"
                className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
              >
                https://gsmscope.com
              </a>
            </div>
          </div>
          <p className="pt-1 font-medium text-slate-800 dark:text-slate-200">
            Thank you for visiting GsmScope. We appreciate your readership and encourage you to use our Website responsibly.
          </p>
        </section>
      </div>
    </div>
  );
}
