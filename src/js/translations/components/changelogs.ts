const uiChangesEn =
  "Multiple localization, accessibility and UI changes/improvements";
const uiChangesNl =
  "Meerdere lokalisatie, toegankelijkheid en UI aanpassingen/verbeteringen";
const otherMinorBugsEn = "Various other minor bugs fixed behind the scenes";
const otherMinorBugsNl =
  "Diverse andere kleine bugs opgelost achter de schermen";

export default {
  en: {
    changelogs: {
      title: "Changelog",
      feature: " = Feature",
      enrichment: " = Enrichment",
      bugfix: " = Bugfix",
      v1_1: {
        newStars: "New way of indicating stars implemented",
        newTime: "Ability to set a different time duration for a checkpoint",
        uiChanges: uiChangesEn,
        betterInvites: "Accepting invitations flow revised & improved",
        landingPage: "Landing page improved and updated",
        sessionLoss: "Improved flow when a session expires",
        groupBackgrounds:
          "Group page background can be customized (page refresh required)",
        databaseQueries: "Several database queries optimized",
        minorBugs: "Various minor bugs fixed behind the scenes",
      },
      v1_2: {
        mobileView: "Mobile view implemented",
        changeLog: "Added the Changelog to the website",
        checkpointNames:
          "Standard Checkpoint names implemented that can be customized",
        groupUserManagement: "Group user management (hide and delete users)",
        removedCommas: "Commas removed from names",
        errorHandling: "Improved error handling",
        uiChanges: uiChangesEn,
        minorBugs: otherMinorBugsEn,
      },
      v1_2_1: {
        betterSecurity: "Improved security",
        uiChanges: uiChangesEn,
        betterModal: "Modal no longer closes when clicking outside",
        minorBugs: otherMinorBugsEn,
      },
      v1_3: {
        personalTrends: "Implemented personal trends",
        WCAG: "Improved entire website to meet <a>WCAG AA compliance</a>",
        exportTrends: "Ability to export personal trends implemented",
        snow: "Snow effect added",
        betterTranslations: "Improved translations(-logic)",
        reworkInvites: "Reworked and improved invites",
        uiChanges: uiChangesEn,
        minorBugs: otherMinorBugsEn,
      },
    },
  },
  nl: {
    changelogs: {
      title: "Changelog",
      feature: " = Feature",
      enrichment: " = Verbetering",
      bugfix: " = Bugfix",
      v1_1: {
        newStars: "Nieuwe manier van sterren aangeven geïmplementeerd",
        newTime:
          "Mogelijkheid om een andere tijdsduur voor een checkpoint in te stellen",
        uiChanges: uiChangesNl,
        betterInvites: "Uitnodigingen accepteren flow herzien & verbeterd",
        landingPage: "Landings pagina verbeterd en geüpdated",
        sessionLoss: "Verbeterde flow bij verval van sessie",
        groupBackgrounds:
          "Achtergrond van groepspagina kan worden aangepast (pagina refresh nodig)",
        databaseQueries: "Verschillende database queries geoptimaliseerd",
        minorBugs: "Diverse kleine bugs opgelost achter de schermen",
      },
      v1_2: {
        mobileView: "Mobiele weergave gemaakt",
        changeLog: "Wijzigingslog toegevoegd aan de website",
        checkpointNames:
          "Standaard Checkpoint namen toegevoegd die aanpasbaar zijn",
        groupUserManagement:
          "Groep gebruikers beheer (verbergen en verwijderen)",
        removedCommas: "Komma's verwijderd uit namen",
        errorHandling: "Verbeterde foutafhandeling",
        uiChanges: uiChangesNl,
        minorBugs: otherMinorBugsNl,
      },
      v1_2_1: {
        betterSecurity: "Beveiliging verbeterd",
        uiChanges: uiChangesNl,
        betterModal:
          "Modal sluit niet meer als er buiten de modal geklikt wordt",
        minorBugs: otherMinorBugsNl,
      },
      v1_3: {
        personalTrends: "Personal trends geïntroduceerd",
        WCAG: "Gehele website verbeterd volgens <a>WCAG AA richtlijnen</a>",
        exportTrends: "Mogelijkheid om persoonlijke trends te exporteren toegevoegd",
        snow: "Sneeuw effect toegevoegd",
        betterTranslations: "Verbeterde vertalingen(-logica)",
        reworkInvites: "Uitnodigingen verbeterd",
        uiChanges: uiChangesNl,
        minorBugs: otherMinorBugsNl,
      },
    },
  },
};
