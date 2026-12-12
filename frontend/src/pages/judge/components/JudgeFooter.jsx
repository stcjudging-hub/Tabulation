import { APP_NAME } from '../../../config/branding';
export default function JudgeFooter({ sysConfig }) {
  const primary = sysConfig.primary_color || '#1B4332';

  return (
    <footer
      className="mt-6 border-t border-white/10"
      style={{ backgroundColor: primary }}
    >
      <div className="max-w-screen-xl 2xl:max-w-[1920px] 3xl:max-w-[2560px] mx-auto px-6 lg:px-10 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/70">
          <span className="font-medium text-white">
            {sysConfig.portal_name || APP_NAME}
          </span>
          <p className="text-center sm:text-right">
            © {new Date().getFullYear()} {sysConfig.school_name || APP_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
