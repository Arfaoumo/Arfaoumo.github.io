import { useEffect, useRef } from "react";
import { copy, type Language } from "../data/content";

export default function Welcome({
  lang,
  setLang,
  dismiss,
}: {
  lang: Language;
  setLang: (lang: Language) => void;
  dismiss: (goToWork?: boolean) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    element.showModal();
    element.querySelector<HTMLElement>(".welcome-primary")?.focus();
    return () => {
      element.close();
      if (previous && previous !== document.body)
        previous.focus({ preventScroll: true });
      else
        document
          .querySelector<HTMLElement>(".home-action")
          ?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="welcome"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-intro"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <div className="welcome-header">
        <span>Mohamed Arfaoui</span>
        <div
          className="language-control"
          role="group"
          aria-label={copy.language[lang]}
        >
          {(["fr", "en", "it"] as const).map((language) => (
            <button
              type="button"
              key={language}
              lang={language}
              aria-pressed={lang === language}
              onClick={() => setLang(language)}
            >
              {language.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <h2 id="welcome-title">{copy.welcomeTitle[lang]}</h2>
      <p id="welcome-intro" className="welcome-intro">
        {copy.welcomeIntro[lang]}
      </p>
      <div className="welcome-hints">
        <div className="welcome-hint">
          <span aria-hidden="true">↗</span>
          <p>{copy.welcomeMenu[lang]}</p>
        </div>
        <div className="welcome-hint">
          <span aria-hidden="true">✥</span>
          <p>{copy.welcomeDrag[lang]}</p>
        </div>
      </div>
      <div className="welcome-actions">
        <button
          type="button"
          className="welcome-primary"
          onClick={() => dismiss(true)}
        >
          {copy.viewWork[lang]} <span aria-hidden="true">↗</span>
        </button>
        <button type="button" onClick={() => dismiss()}>
          {copy.skipWelcome[lang]}
        </button>
      </div>
    </dialog>
  );
}
