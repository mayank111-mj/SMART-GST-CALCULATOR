import { DEVELOPER, DIGITAL_HEROES } from '../../constants/appConstants';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-container py-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <a
            href={DIGITAL_HEROES.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            {DIGITAL_HEROES.label}
          </a>

          <div className="text-sm text-slate-600">
            <p>
              Developed by{' '}
              <span className="font-medium text-slate-800">{DEVELOPER.name}</span>
            </p>
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="mt-1 inline-block text-primary transition-colors hover:text-indigo-700 focus:outline-none focus:underline"
            >
              {DEVELOPER.email}
            </a>
          </div>

          <p className="text-xs text-slate-400">
            &copy; {currentYear} Smart GST Calculator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
