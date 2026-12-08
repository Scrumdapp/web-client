export default {
  en: {
    tribes: {
      title: "Tribes | Scrumdapp",
      pageTitle: "Tribes",
      newtribe: "New tribe",
      notribes: "No tribes have been found...",
      searchPlaceholder: "Search for tribes",
      searchAlt: "Search here for tribes",
      createtribe: "Tribe Name",
      image: "Tribe image for {{tribename}}",
      submit: "Submit",
      groupCount: "{{count}} groups",
      userCount: "{{count}} members",
      archivedTitle: "Archived tribes",
      noArchived: "No archived tribes found.",
      checkpoint: {
        checkpointTitleDescription:
          "{{activeGroupCount}} of {{groupCount}} groups · {{activeUserCount}} of {{userCount}} members submitted",
      },
      groups: {
        title: "Group management | Scrumdapp",
        header: "Group management",
        noResults: {
          title: "No groups in this tribe yet",
          description:
            "There are no groups in this tribe yet. Create a new group or import existing groups using the buttons above.",
        },
        import: "Import groups",
        list: {
          header: "Groups",
          groupCount: "{{count}} groups",
          group: "Group",
          users: "Members",
          actions: "Actions",
          userCount: "{{count}} members",
          manage: "Manage",
          add: "Add members",
        },
        users: {
          modal: {
            header: "Add members to {{groupName}}",
            description: "",
          },
          move: {
            header: "Move {{userName}} to another group",
            description:
              "Select a group to move {{userName}} to. The user will be removed from the current group and added to the selected group.",
            noGroups:
              "There are no other groups available to move {{userName}} to.",
            submit: "Move",
          },
        },
        delete: "Remove group from tribe",
        modal: {
          remove: {
            header: "Remove {{groupName}} from the tribe",
            description:
              "Are you sure you want to remove {{groupName}} from the tribe? You only remove the group out from the tribe; the group continues to exist.",
            confirm: "Remove",
          },
          import: {
            header: "Add existing groups to {{tribeName}}",
            description:
              "Select groups that already exist in Scrumdapp. They will be added to this tribe, along with their members.",
            submit: "Import",
            noGroups:
              "There are no existing groups that are not already part of this tribe. Create a new group to add it to the tribe.",
          },
        },
      },
    },
  },
  nl: {
    tribes: {
      title: "Tribes | Scrumdapp",
      pageTitle: "Tribes",
      newtribe: "Nieuwe tribe",
      notribes: "Geen tribes gevonden...",
      searchPlaceholder: "Zoek naar tribes",
      searchAlt: "Zoek hier naar tribes",
      createtribe: "Tribe Naam",
      image: "Tribe afbeelding voor {{tribename}}",
      submit: "Maak aan",
      groupCount: "{{count}} groepen",
      userCount: "{{count}} leden",
      archivedTitle: "Gearchiveerde tribes",
      noArchived: "Geen gearchiveerde tribes gevonden.",
      checkpoint: {
        checkpointTitleDescription:
          "{{activeGroupCount}} van de {{groupCount}} groepen · {{activeUserCount}} van de {{userCount}} leden ingevuld",
      },
      groups: {
        title: "Groepsbeheer | Scrumdapp",
        header: "Groepsbeheer",
        noResults: {
          title: "Nog geen groepen in deze tribe",
          description:
            "Er zitten nog geen groepen in deze tribe. Maak een nieuwe groep of importeer bestaande groepen met bovenstaande knoppen.",
        },
        import: "Groepen importeren",
        list: {
          header: "Groepen",
          groupCount: "{{count}} groepen",
          group: "Groep",
          users: "Leden",
          actions: "Acties",
          userCount: "{{count}} leden",
          manage: "Beheren",
          add: "Leden toevoegen",
        },
        users: {
          modal: {
            header: "Leden toevoegen aan {{groupName}}",
            description: "",
          },
          move: {
            header: "Verplaats {{userName}} naar een andere groep",
            description:
              "Selecteer een groep waar {{userName}} naartoe verplaatst moet worden. De gebruiker wordt verwijderd uit de huidige groep en toegevoegd aan de geselecteerde groep.",
            noGroups:
              "Er zijn geen andere groepen beschikbaar om {{userName}} naartoe te verplaatsen.",
            submit: "Verplaats",
          },
        },
        delete: "Verwijder groep uit tribe",
        modal: {
          remove: {
            header: "Verwijder {{groupName}} uit de tribe",
            description:
              "Weet je zeker dat je {{groupName}} uit de tribe wilt verwijderen? Je haalt de groep alleen uit de tribe, de groep blijft wel bestaan.",
            confirm: "Verwijder",
          },
          import: {
            header: "Voeg bestaande groepen toe aan {{tribeName}}",
            description:
              "Kies groepen die al in Scrumdapp bestaan. Ze worden aan deze tribe toegevoegd, met hun leden.",
            submit: "Importeren",
            noGroups:
              "Er zijn geen bestaande groepen die nog niet in deze tribe zitten. Maak een nieuwe groep aan om deze toe te voegen aan de tribe.",
          },
        },
      },
    },
  },
};
