import { ShieldCheck, Lock, Eye, Cookie, FileText, Share2, Database, Globe2, Megaphone, Clock, RefreshCw, CheckCircle2, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSeoMeta } from '../seo/SeoMeta';
import FormattedContent from '../common/FormattedContent';

export default function PrivacyPolicyView() {
  const { websiteContent, setActiveTab, triggerNavigation } = useApp();

  useSeoMeta({
    title: 'Privacy Policy — Data Protection & Transparency',
    description:
      'Read the GsmScope Privacy Policy explaining how we collect, use, maintain, and disclose information from visitors of https://gsmscope.com.',
    type: 'website',
    canonicalPath: '/?tab=privacy',
  });

  const navigateToContact = () => {
    triggerNavigation(() => {
      setActiveTab('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6 animate-fadeIn pb-16">
      {/* Page Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold uppercase">
          <ShieldCheck className="w-4 h-4" />
          <span>Legal &amp; Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-['Space_Grotesk'] tracking-tight">
          Privacy Policy
        </h1>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {websiteContent?.privacyPolicyContent && websiteContent.privacyPolicyContent.trim() && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <FormattedContent content={websiteContent.privacyPolicyContent} />
          </div>
        )}

        {/* Overview */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p>
            This Privacy Policy explains how <strong>GsmScope</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, maintains, and discloses information from visitors (&ldquo;Users&rdquo;) of the GsmScope website (
            <a
              href="https://gsmscope.com"
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
            >
              https://gsmscope.com
            </a>
            ), referred to as the &ldquo;Site.&rdquo; This policy applies to the Site and all content, features, and services offered by GsmScope.
          </p>
        </div>

        {/* Personal Identification Information */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Personal Identification Information</span>
          </h2>
          <p>
            Visitors can browse GsmScope without creating an account, registering, or subscribing to an email service. However, we may collect personal identification information when visitors voluntarily interact with certain features of our website.
          </p>
          <p>These activities may include:</p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
            <li>
              <strong>Comments:</strong> When visitors leave comments on our articles, we may collect the information provided in the comment form, including their name, email address, comment content, and other information requested by the form.
            </li>
            <li>
              <strong>Phone Reviews:</strong> Visitors may submit their own reviews, ratings, opinions, and feedback about mobile phones featured on GsmScope. Information submitted through these forms may include a name, email address, review content, and other details requested by the submission form.
            </li>
            <li>
              <strong>Contact Form:</strong> When visitors contact us through our Contact Page, we may collect their name, email address, message, and an optional WhatsApp number if they choose to provide one.
            </li>
          </ul>
          <p>
            We collect this information only when visitors voluntarily submit it. Providing an optional WhatsApp number is entirely at the visitor&rsquo;s discretion.
          </p>
          <p>
            We use submitted information to publish or manage comments and phone reviews, respond to inquiries, prevent spam, moderate submissions, and improve our services.
          </p>
          <p>
            Please note that comments and phone reviews may be publicly visible on our website. Visitors should avoid including sensitive personal information in content they intend to publish publicly.
          </p>
        </section>

        {/* Non-Personal Identification Information */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Non-Personal Identification Information</span>
          </h2>
          <p>
            We may collect non-personal identification information whenever Users interact with our Site. This information may include browser type, device type, operating system, Internet service provider, IP address, connection details, and other technical information about how Users access and interact with our Site.
          </p>
          <p>
            We use this information to understand how visitors use our website, monitor website performance, detect technical problems, and improve the overall browsing experience.
          </p>
        </section>

        {/* Web Browser Cookies */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Cookie className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Web Browser Cookies</span>
          </h2>
          <p>
            Our Site may use cookies to improve the User experience. Cookies are small data files stored on a User&rsquo;s device by their web browser for record-keeping purposes and, in some cases, to collect information about how the Site is used.
          </p>
          <p>
            Cookies may also be used to remember comment-related information, improve website functionality, analyze traffic, and support third-party advertising services.
          </p>
          <p>
            Third-party services, including advertising and analytics providers, may also use cookies or similar technologies when visitors access our Site.
          </p>
          <p>
            Users may configure their web browsers to refuse cookies or notify them whenever cookies are being sent. However, disabling cookies may affect certain website features or services.
          </p>
        </section>

        {/* How We Use Collected Information */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>How We Use Collected Information</span>
          </h2>
          <p>GsmScope may collect and use information for the following purposes:</p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
            <li>
              <strong>To improve our website:</strong> We use feedback and website usage information to improve our content, features, and overall user experience.
            </li>
            <li>
              <strong>To publish comments and reviews:</strong> Information voluntarily submitted through our comment and phone review forms may be used to display, manage, and moderate visitor contributions.
            </li>
            <li>
              <strong>To respond to inquiries:</strong> Information submitted through our Contact Page may be used to respond to questions, feedback, suggestions, and other communications.
            </li>
            <li>
              <strong>To communicate with visitors:</strong> If a visitor voluntarily provides a WhatsApp number, we may use it to respond to their inquiry when necessary and appropriate.
            </li>
            <li>
              <strong>To prevent spam and abuse:</strong> We may process submitted information and technical data to identify spam, fraudulent submissions, inappropriate content, and other misuse of our website.
            </li>
            <li>
              <strong>To understand visitor behavior:</strong> Technical and usage information may help us understand how visitors interact with our smartphone specifications, reviews, comparisons, and technology news.
            </li>
            <li>
              <strong>To monitor website performance:</strong> We may use analytics and technical information to identify errors, improve loading speed, and maintain website functionality.
            </li>
            <li>
              <strong>To maintain website security:</strong> We may process technical information to detect suspicious activity and protect our Site against unauthorized access.
            </li>
          </ul>
        </section>

        {/* How We Protect Your Information */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>How We Protect Your Information</span>
          </h2>
          <p>
            We adopt appropriate data collection, storage, processing, and security practices to protect information against unauthorized access, alteration, disclosure, or destruction.
          </p>
          <p>
            We take reasonable steps to protect information submitted through our website, including comments, phone reviews, and contact forms.
          </p>
          <p>
            However, no method of transmitting or storing information over the Internet is completely secure. Therefore, we cannot guarantee absolute security.
          </p>
        </section>

        {/* Sharing Your Personal Information */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Share2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Sharing Your Personal Information</span>
          </h2>
          <p>
            We do not sell, trade, or rent visitors&rsquo; personal identification information to others.
          </p>
          <p>
            We may share non-personal, aggregated, or technical information with trusted service providers, advertising partners, analytics providers, and business partners for legitimate purposes, including website operation, performance monitoring, and advertising.
          </p>
          <p>
            We may also use third-party service providers to help operate, maintain, and improve our website. These providers may process certain information on our behalf in accordance with their respective privacy policies and applicable requirements.
          </p>
          <p>
            Information submitted through comments, phone reviews, and other public contribution features may be displayed publicly as part of the content on GsmScope. However, we do not intentionally publish private contact information, such as email addresses or optional WhatsApp numbers, submitted through our Contact Form.
          </p>
        </section>

        {/* Aggregate and/or De-Identified Data */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Aggregate and/or De-Identified Data</span>
          </h2>
          <p>
            To better understand our website and its visitors, we may analyze information in aggregate or de-identified form. This information helps us operate, maintain, manage, and improve GsmScope.
          </p>
          <p>
            Aggregate and de-identified information does not directly identify individual visitors. We may share such information with service providers, affiliates, business partners, and other third parties for analytics, advertising, research, and other lawful business purposes.
          </p>
        </section>

        {/* Third-Party Websites */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Third-Party Websites</span>
          </h2>
          <p>
            Visitors may encounter advertisements, links, or other content on our Site that direct them to websites and services operated by third parties.
          </p>
          <p>
            We do not control the content, privacy practices, or policies of these external websites and are not responsible for their activities.
          </p>
          <p>
            Third-party websites may have their own privacy policies and terms of service. Visiting or interacting with any external website is subject to its respective terms and privacy practices.
          </p>
          <p>
            We encourage visitors to review the privacy policies of third-party websites before providing personal information.
          </p>
        </section>

        {/* Advertising */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Advertising</span>
          </h2>
          <p>
            Advertisements displayed on GsmScope may be delivered by third-party advertising partners. These advertising partners may use cookies, web beacons, or similar technologies to recognize visitors&rsquo; devices and collect information about their visits to this and other websites.
          </p>
          <p>
            This information may be used to deliver advertisements based on browsing activity and interests.
          </p>
          <p>
            Our Privacy Policy does not govern the use of cookies or other tracking technologies by third-party advertisers. Visitors should consult the respective privacy policies of these advertising providers for more information.
          </p>
        </section>

        {/* Google AdSense */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Google AdSense</span>
          </h2>
          <p>GsmScope may use Google AdSense to display advertisements.</p>
          <p>
            Google and its advertising partners may use cookies and similar technologies to display advertisements based on visitors&rsquo; previous visits to our Site and other websites.
          </p>
          <p>
            These technologies may help deliver personalized advertisements based on browsing activity and interests.
          </p>
          <p>
            For more information about how Google uses information from websites and applications that use its services, visit:{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-mono text-xs break-all"
            >
              https://policies.google.com/technologies/ads
            </a>
          </p>
          <p>
            Visitors may also manage or disable personalized advertising through Google&rsquo;s Ads Settings:{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-mono text-xs break-all"
            >
              https://adssettings.google.com/
            </a>
          </p>
          <p>
            Disabling personalized advertising does not necessarily mean that visitors will stop seeing advertisements.
          </p>
        </section>

        {/* Data Retention */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Data Retention</span>
          </h2>
          <p>
            We retain information submitted through comments, phone reviews, and contact forms for as long as reasonably necessary to fulfill the purposes for which it was collected, including maintaining published content, responding to inquiries, preventing spam, resolving disputes, and complying with applicable legal obligations.
          </p>
          <p>
            Visitors may contact us to request access to, correction of, or deletion of personal information they have submitted, subject to applicable legal and operational requirements.
          </p>
          <p>
            We may retain certain information where necessary for security, legal compliance, or legitimate business purposes.
          </p>
        </section>

        {/* Changes to This Privacy Policy */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Changes to This Privacy Policy</span>
          </h2>
          <p>GsmScope reserves the right to update this Privacy Policy at any time.</p>
          <p>
            When changes are made, we will update the revision date on this page. We encourage visitors to review this page periodically to stay informed about how we collect, use, and protect information.
          </p>
          <p>
            Your continued use of the Site after changes to this Privacy Policy have been published constitutes your acceptance of those changes.
          </p>
        </section>

        {/* Your Acceptance of This Privacy Policy */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Your Acceptance of This Privacy Policy</span>
          </h2>
          <p>
            By using GsmScope and voluntarily submitting information through our comments, phone review, or contact forms, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
          </p>
          <p>
            If you do not agree with this Privacy Policy, please discontinue using the relevant features of our Site.
          </p>
        </section>

        {/* Contacting Us */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-['Space_Grotesk'] flex items-center gap-2">
            <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Contacting Us</span>
          </h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, you can contact us through our{' '}
            <button
              type="button"
              onClick={navigateToContact}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium cursor-pointer"
            >
              Contact Page
            </button>{' '}
            or by email:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs font-mono">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Email: </span>
              <a
                href={`mailto:${websiteContent?.contactEmail?.trim() || 'info@gsmscope.com'}`}
                className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
              >
                {websiteContent?.contactEmail?.trim() || 'info@gsmscope.com'}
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
            We appreciate your trust in GsmScope and are committed to respecting your privacy while you explore our smartphone specifications, reviews, comparisons, and technology news.
          </p>
        </section>
      </div>
    </div>
  );
}
