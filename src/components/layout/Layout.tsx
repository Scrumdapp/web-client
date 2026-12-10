import type { PropsWithChildren } from "react";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";
import { BackgroundProvider } from "../../js/context/background/BackgroundProvider.tsx";
import { useCurrentBackground } from "../../js/context/background/hooks.ts";
import { useTranslation } from "react-i18next";
import FooterMobile from "./FooterMobile.tsx";
import HeaderMobile from "./HeaderMobile.tsx";
import { useAutoOpenChangelog } from "../../js/context/changelogLogic.ts";
import { useModalState } from "../../js/hooks/useModalState.ts";
import ChangeLogModal from "../modals/ChangeLogModal.tsx";
import SnowToggle from "../generic/snowfall/SnowToggle.tsx";

export default function Layout({ children }: PropsWithChildren) {
  const { t } = useTranslation();
  const changelogModal = useModalState();
  useAutoOpenChangelog(changelogModal);

  return (
    <BackgroundProvider initialBackground={"1"}>
      <div className="min-h-dvh flex flex-col">
        <a className="skip-link" href="#header">
          {t("a11y.skipToContentHeader")}
        </a>
        <a className="skip-link" href="#main-content">
          {t("a11y.skipToContentMain")}
        </a>
        <a className="skip-link" href="#footer">
          {t("a11y.skipToContentFooter")}
        </a>
        <div id="header" className="hidden md:block">
          <Header />
        </div>
        <div className="block md:hidden">
          <HeaderMobile />
        </div>
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col">
          {children}
        </main>
        <div id="footer" className="hidden md:block">
          <Footer />
        </div>
        <div className="block md:hidden">
          <FooterMobile />
        </div>
        <ChangeLogModal modal={changelogModal} />
        <BackgroundDisplayer />
      </div>
      <SnowToggle />
    </BackgroundProvider>
  );
}

function BackgroundDisplayer() {
  const bg = useCurrentBackground();
  return (
    <img
      src={`/backgrounds/${bg ?? "1"}.webp`}
      className="fixed object-cover right-0 left-0 top-0 bottom-0 w-full max-w-full h-full -z-1 opacity-15"
      alt=""
      aria-hidden="true"
    />
  );
}
