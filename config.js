window.CONFIG = {

  /* ─── IDENTITÉ CLIENT ─── */
  client: {
    name:    "Audit Experts",
    initials:"AE",
    tagline: "Cabinet d'expertise comptable · Paris 8e · PME · Professions libérales · Startups · Dirigeants exigeants",
    colors: {
      primary:   "#0D1B2A",   /* navy premium Paris     */
      secondary: "#C5A028",   /* or expertise           */
      accent:    "#1A6B9A"    /* bleu confiance         */
    }
  },

  /* ─── SLIDE 1 — COVER ─── */
  cover: {
    headline:  "H'appi pour Audit Experts",
    sub:       "Automatiser la collecte de documents, les rappels fiscaux et l'onboarding client — pour que vos collaborateurs se concentrent sur le conseil à valeur ajoutée",
    chips: [
      { label: "📂 Collecte de documents automatisée"    },
      { label: "📅 Calendrier fiscal personnalisé"       },
      { label: "🚀 Onboarding nouveau client guidé"      },
      { label: "⚡ 1er bot expertise comptable de France" }
    ],
    presenter: "Nicolas Bayonne",
    role:      "Fondateur H'appi",
    contact:   "nbayonne76@gmail.com · contact@happi-bot.com",
    date:      "Mars 2026"
  },

  /* ─── SLIDE 2 — PROBLÈME ─── */
  problems: [
    {
      icon:  "📂",
      title: "Relances documents : le temps perdu de chaque cabinet",
      desc:  "Relevés bancaires, factures, fiches de paie, notes de frais — chaque mois, vos collaborateurs passent des heures à relancer les mêmes clients pour les mêmes documents manquants. Sans canal automatisé, ces micro-relances s'accumulent, retardent les clôtures et mobilisent des experts sur des tâches qui ne nécessitent aucune qualification."
    },
    {
      icon:  "📅",
      title: "Échéances fiscales : vos clients ne savent pas ce qu'ils doivent faire ni quand",
      desc:  "TVA mensuelle ou trimestrielle, IS, liasse fiscale, DSN, CFE, CVAE — le calendrier fiscal est complexe et varie selon la structure juridique et le régime. Vos clients vous appellent régulièrement pour savoir ce qu'ils doivent faire avant quelle date, générant des interruptions chroniques pour votre équipe."
    },
    {
      icon:  "🚀",
      title: "Onboarding et qualification : premier contact non structuré",
      desc:  "Un nouveau client potentiel vous contacte pour créer sa société, changer de structure ou reprendre une entreprise. Sans canal de qualification, le premier rendez-vous est souvent trop générique — votre collaborateur découvre la situation au lieu de démarrer directement sur les recommandations. Temps perdu, image moins percutante."
    }
  ],

  /* ─── SLIDE 3 — SOLUTION ─── */
  features: [
    {
      icon:  "📂",
      title: "Collecte de documents automatisée : zéro relance manuelle",
      desc:  "Le bot contacte chaque client au bon moment avec la liste exacte des documents à fournir selon son profil (régime TVA, type de structure, secteur). Rappels automatiques à J-7, J-3, J-1. Votre équipe reçoit une notification dès que le dossier est complet — plus jamais de relance manuelle.",
      tag:   "En production"
    },
    {
      icon:  "📅",
      title: "Calendrier fiscal intelligent : chaque client sait ce qu'il doit faire",
      desc:  "Le bot génère un calendrier fiscal personnalisé selon le statut juridique, le régime TVA et l'exercice fiscal de chaque client. Rappels proactifs avant chaque échéance avec la liste des documents concernés. Vos clients anticipent — vous clôturez dans les délais.",
      tag:   "En production"
    },
    {
      icon:  "🚀",
      title: "Onboarding guidé : premier RDV directement opérationnel",
      desc:  "Le bot qualifie le besoin du nouveau client avant le premier rendez-vous : type de structure souhaité, chiffre d'affaires estimé, secteur, situation actuelle (création, reprise, changement de cabinet). Votre collaborateur arrive avec un dossier pré-rempli et commence directement sur les recommandations.",
      tag:   "Phase 2"
    }
  ],

  /* ─── SLIDE 4 — DÉMO CHATBOT ─── */
  chatbot: {
    name:    "Assistant H'appi · Audit Experts",
    welcome: "Bonjour et bienvenue chez Audit Experts. 📊\nJe suis votre assistant comptable digital. Comment puis-je vous aider ?",
    steps: {
      start: {
        opts: [
          ["📂 Transmettre mes documents du mois",    "documents"],
          ["📅 Mon calendrier fiscal",                "calendrier"],
          ["🚀 Créer ou structurer mon activité",     "creation"],
          ["📊 Suivre mon dossier",                   "dossier"],
          ["❓ Questions comptables & fiscales",      "faq"],
          ["📞 Contacter mon expert-comptable",       "contact"]
        ]
      },

      /* ── DOCUMENTS ── */
      documents: {
        fan: "📂 Transmettre mes documents",
        bot: "Je vous aide à préparer votre dossier mensuel. Quel est votre statut ?",
        opts: [
          ["🏢 Société (SAS / SARL / SA…)",           "doc_societe"],
          ["🧑‍💼 Auto-entrepreneur / Micro",           "doc_ae"],
          ["⚕️ Profession libérale",                  "doc_liberal"],
          ["🎨 Artiste / Intermittent / Influenceur", "doc_artiste"],
          ["← Retour",                                "start"]
        ]
      },
      doc_societe: {
        fan: "🏢 Société",
        bot: "Pour votre clôture mensuelle, voici les documents à transmettre :\n\n• Relevés bancaires de tous vos comptes (pro + épargne)\n• Factures de ventes émises ce mois\n• Factures d'achats et notes de frais\n• Justificatifs de dépenses en espèces\n• Fiches de paie si vous avez des salariés\n• Contrats signés avec nouveaux clients/fournisseurs\n\nDéposez-les dans votre espace client ou transmettez-les par email à votre collaborateur dédié.",
        opts: [["📞 Contacter mon expert", "contact"], ["← Retour", "start"]]
      },
      doc_ae: {
        fan: "🧑‍💼 Auto-entrepreneur",
        bot: "Pour votre déclaration de chiffre d'affaires, transmettez chaque mois (ou trimestre selon votre option) :\n\n• Total des encaissements du mois avec justificatifs\n• Factures émises (numérotées dans l'ordre)\n• Achats professionnels si vous souhaitez un suivi\n• Relevé bancaire du compte dédié si vous en avez un\n\nPensez à déclarer votre CA sur autoentrepreneur.urssaf.fr avant le dernier jour du mois suivant.",
        opts: [["← Retour", "start"]]
      },
      doc_liberal: {
        fan: "⚕️ Profession libérale",
        bot: "Pour votre déclaration 2035 (BNC), les documents mensuels à transmettre sont :\n\n• Livre de recettes (encaissements par patient/client)\n• Notes d'honoraires ou factures émises\n• Relevé bancaire du compte professionnel\n• Reçus de dépenses professionnelles (formation, matériel, loyer cabinet)\n• Cotisations CARMF/CARPIMKO/CARCDSF selon votre profession\n\nJe vous rappelle les spécificités fiscales de votre profession sur demande.",
        opts: [["❓ Questions fiscales", "faq"], ["← Retour", "start"]]
      },
      doc_artiste: {
        fan: "🎨 Artiste / Influenceur",
        bot: "Pour les artistes, intermittents et créateurs de contenu, les documents à transmettre sont :\n\n• Bulletins de salaire Audiens / cachets perçus\n• Contrats de prestation (marques, agences, plateformes)\n• Revenus plateformes : YouTube, Instagram, TikTok, Twitch (relevés)\n• Factures émises si en société ou en libéral\n• Frais professionnels : matériel, studio, déplacements, costumes\n\nVotre régime fiscal (artiste-auteur, auto-entrepreneur, SAS) détermine le traitement — votre expert-comptable valide avec vous.",
        opts: [["🚀 Structurer mon activité", "creation"], ["← Retour", "start"]]
      },

      /* ── CALENDRIER ── */
      calendrier: {
        fan: "📅 Mon calendrier fiscal",
        bot: "Quel est votre statut juridique ? Je génère votre calendrier fiscal personnalisé.",
        opts: [
          ["🏢 SAS / SARL soumise à l'IS",            "cal_is"],
          ["🧑‍💼 Auto-entrepreneur",                  "cal_ae"],
          ["⚕️ Profession libérale (BNC)",             "cal_bnc"],
          ["🏠 SCI ou investissement immobilier",      "cal_sci"],
          ["← Retour",                                "start"]
        ]
      },
      cal_is: {
        fan: "🏢 Société IS",
        bot: "📅 Vos grandes échéances fiscales annuelles :\n\n• TVA : mensuelle (CA > 789k€) ou trimestrielle — déclaration CA3 au plus tard le 19 du mois suivant\n• IS : acomptes trimestriels (15 mars, 15 juin, 15 sept, 15 déc) + solde 15 avril\n• Liasse fiscale : 3 mois après la clôture de l'exercice\n• DSN : mensuelle, avant le 5 ou le 15 selon effectif\n• CFE : 15 décembre\n\nVotre collaborateur Audit Experts vous envoie les rappels personnalisés avant chaque échéance.",
        opts: [["← Retour", "start"]]
      },
      cal_ae: {
        fan: "🧑‍💼 Auto-entrepreneur",
        bot: "📅 Vos échéances auto-entrepreneur :\n\n• Déclaration CA URSSAF : mensuelle ou trimestrielle (dernier jour du mois suivant la période)\n• CFE : 15 décembre si CA > 5 000€\n• Déclaration IR : mai/juin — vos revenus AE s'intègrent à votre déclaration personnelle\n• Franchise TVA : vérifiez annuellement si vous dépassez 36 800€ (services) ou 91 900€ (commerce)\n\nSi vous approchez des seuils de TVA, contactez-nous — la transition doit être anticipée.",
        opts: [["← Retour", "start"]]
      },
      cal_bnc: {
        fan: "⚕️ Profession libérale BNC",
        bot: "📅 Vos échéances BNC :\n\n• Déclaration 2035 : 2ème quinzaine de mai (en même temps que la déclaration IR)\n• TVA si assujetti : mensuelle ou trimestrielle selon votre CA\n• Cotisations retraite CARMF/CARPIMKO/CARCDSF : appel annuel + acomptes\n• CFE : 15 décembre\n• Déclaration IR globale : fin mai/début juin\n\nLa gestion des cotisations sociales obligatoires selon votre caisse est un point clé — votre expert vous accompagne.",
        opts: [["← Retour", "start"]]
      },
      cal_sci: {
        fan: "🏠 SCI / Immobilier",
        bot: "📅 Vos échéances SCI :\n\n• Si SCI à l'IR : déclaration 2072 en mai/juin + intégration dans votre IR personnel\n• Si SCI à l'IS : même calendrier qu'une société (IS + liasse)\n• Taxe foncière : octobre\n• IFI si patrimoine net > 1,3M€ : déclaration en mai/juin\n• CFE : 15 décembre si activité commerciale\n\nLe choix IS vs IR pour votre SCI a des impacts importants — consultez votre expert avant toute décision.",
        opts: [["📞 Contacter mon expert", "contact"], ["← Retour", "start"]]
      },

      /* ── CRÉATION ── */
      creation: {
        fan: "🚀 Créer ou structurer mon activité",
        bot: "Quelle est votre situation ?",
        opts: [
          ["🆕 Je crée mon activité",                 "crea_nouveau"],
          ["🔄 Je veux changer de structure",         "crea_changement"],
          ["🤝 Je reprends une entreprise",           "crea_reprise"],
          ["📈 Je développe / lève des fonds",        "crea_dev"],
          ["← Retour",                                "start"]
        ]
      },
      crea_nouveau: {
        fan: "🆕 Création d'activité",
        bot: "La structure juridique idéale dépend de plusieurs facteurs. Répondez à ces 3 questions :\n\n1. Serez-vous seul ou avec des associés ?\n2. Quel CA estimez-vous la première année ?\n3. Souhaitez-vous vous verser un salaire ou des dividendes ?\n\nSelon vos réponses, nous recommanderons SAS, SARL, EURL, SASU ou auto-entrepreneur. Un expert vous rappelle sous 24h pour une consultation gratuite de 30 minutes.",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },
      crea_changement: {
        fan: "🔄 Changement de structure",
        bot: "Changer de structure juridique (auto-entrepreneur → SAS, SARL → SAS, passage à l'IS…) peut générer des économies fiscales et sociales significatives — mais aussi des coûts et des délais à anticiper. Indiquez-moi votre structure actuelle et votre CA — je vous prépare une analyse comparative avant votre rendez-vous.",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },
      crea_reprise: {
        fan: "🤝 Reprise d'entreprise",
        bot: "La reprise d'une entreprise nécessite un audit comptable et financier préalable (due diligence). Audit Experts accompagne les repreneurs sur l'analyse des bilans, la valorisation, la structuration du financement et le montage juridique optimal. Indiquez-moi le secteur et la taille de la cible — un expert senior vous contacte sous 24h.",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },
      crea_dev: {
        fan: "📈 Développement / Levée de fonds",
        bot: "Audit Experts accompagne les startups et PME en croissance sur la préparation des dossiers de financement, les tableaux de bord investisseurs, les prévisions financières et les due diligences. Nous travaillons régulièrement avec des dirigeants qui lèvent entre 200k€ et plusieurs millions. Quel est votre projet ?",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },

      /* ── DOSSIER ── */
      dossier: {
        fan: "📊 Suivre mon dossier",
        bot: "Quelle information souhaitez-vous sur votre dossier ?",
        opts: [
          ["📋 Statut de ma déclaration",             "dos_statut"],
          ["💶 Ma liasse fiscale",                    "dos_liasse"],
          ["📊 Mon bilan",                            "dos_bilan"],
          ["← Retour",                                "start"]
        ]
      },
      dos_statut: {
        fan: "📋 Statut déclaration",
        bot: "Je transmets votre demande de statut à votre collaborateur dédié chez Audit Experts. Indiquez-moi votre nom et la déclaration concernée (TVA du mois, IS, liasse, IR…) — vous recevez une réponse sous 2 heures ouvrées.",
        opts: [["← Retour", "start"]]
      },
      dos_liasse: {
        fan: "💶 Liasse fiscale",
        bot: "Votre liasse fiscale est déposée dans les 3 mois suivant la clôture de votre exercice. Si vous avez besoin d'une confirmation de dépôt, d'une copie ou d'une explication d'un poste, indiquez-moi votre raison sociale — votre expert vous répond sous 24h.",
        opts: [["← Retour", "start"]]
      },
      dos_bilan: {
        fan: "📊 Mon bilan",
        bot: "Votre bilan annuel est établi en clôture d'exercice et signé par votre expert-comptable. Si vous avez besoin d'un bilan intermédiaire pour un financement, une cession ou un investisseur, indiquez-le-moi — votre expert prépare un état comptable provisoire sur demande.",
        opts: [["📞 Contacter mon expert", "contact"], ["← Retour", "start"]]
      },

      /* ── FAQ ── */
      faq: {
        fan: "❓ Questions comptables & fiscales",
        bot: "Quel sujet vous intéresse ?",
        opts: [
          ["💸 TVA — règles et récupération",         "faq_tva"],
          ["🏠 Charges déductibles",                  "faq_charges"],
          ["💼 Rémunération dirigeant",               "faq_remuneration"],
          ["📱 Statut influenceur / créateur",        "faq_influenceur"],
          ["← Retour",                                "start"]
        ]
      },
      faq_tva: {
        fan: "💸 TVA",
        bot: "La TVA est collectée sur vos ventes et récupérée sur vos achats professionnels. Taux normal : 20%. Taux réduits : 10% (restauration, travaux) et 5,5% (alimentaire, livres). Vous pouvez récupérer la TVA sur vos achats professionnels si vous êtes assujetti. En dessous de 36 800€ de CA (services), vous bénéficiez de la franchise en base. Des règles spécifiques s'appliquent à l'export et au e-commerce — votre expert vous détaille votre situation.",
        opts: [["← Retour", "start"]]
      },
      faq_charges: {
        fan: "🏠 Charges déductibles",
        bot: "Les principales charges déductibles en société : loyer bureau/local, salaires et charges sociales, matériel et logiciels, frais de déplacement (IK ou véhicule de société), téléphone et internet pro, formation, abonnements professionnels, frais de représentation raisonnables. Le télétravail ouvre droit à une quote-part des charges du domicile. Votre expert optimise votre liste selon votre secteur.",
        opts: [["← Retour", "start"]]
      },
      faq_remuneration: {
        fan: "💼 Rémunération dirigeant",
        bot: "En SAS : vous vous versez un salaire (charges sociales ~80%) ou des dividendes (flat tax 30% ou barème IR). L'optimisation dépend de votre tranche marginale d'imposition et de votre besoin de protection sociale. En SARL gérant majoritaire : statut TNS, cotisations plus faibles mais protection moindre. Aucune solution universelle — votre expert simule l'optimisation selon votre situation.",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },
      faq_influenceur: {
        fan: "📱 Influenceur / Créateur de contenu",
        bot: "Les revenus des créateurs de contenu (YouTube, Instagram, TikTok, Twitch, Substack…) sont imposables dès le premier euro. Trois structures possibles selon votre niveau :\n\n• Auto-entrepreneur si CA < 36 800€/an : le plus simple\n• SASU si CA > 50k€ : optimisation fiscale et protection sociale\n• SARL si association avec un partenaire\n\nLes partenariats marques, le merchandising et les plateformes ont chacun un traitement spécifique. Audit Experts accompagne plusieurs créateurs — votre expert vous guide selon votre profil.",
        opts: [["📞 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },

      /* ── CONTACT ── */
      contact: {
        fan: "📞 Contacter mon expert-comptable",
        bot: "Je vous mets en relation avec la bonne personne chez Audit Experts. Quel est votre besoin ?",
        opts: [
          ["🆕 Je ne suis pas encore client",         "contact_prospect"],
          ["👤 Je suis client — question urgente",     "contact_urgent"],
          ["📅 Prendre rendez-vous",                  "contact_rdv"],
          ["← Retour",                                "start"]
        ]
      },
      contact_prospect: {
        fan: "🆕 Nouveau contact",
        bot: "Bienvenue ! Audit Experts propose un premier rendez-vous de découverte gratuit et sans engagement. Indiquez-moi votre secteur d'activité, votre structure actuelle (ou votre projet) et votre principal besoin — un expert vous rappelle sous 24h pour un échange personnalisé.",
        opts: [["← Retour", "start"]]
      },
      contact_urgent: {
        fan: "👤 Question urgente",
        bot: "Je transmets votre demande en priorité à votre collaborateur dédié. Indiquez-moi votre nom, la nature de la question et si possible votre numéro de téléphone — vous êtes rappelé sous 2 heures ouvrées.",
        opts: [["← Retour", "start"]]
      },
      contact_rdv: {
        fan: "📅 Prendre rendez-vous",
        bot: "Nos experts reçoivent sur rendez-vous au 24 avenue de Messine, Paris 8e, ou en visioconférence. Indiquez-moi le sujet du rendez-vous, vos disponibilités et si vous préférez présentiel ou visio — votre collaborateur confirme le créneau sous 24h.",
        opts: [["← Retour", "start"]]
      }
    }
  },

  /* ─── SLIDE 5 — TÉMOIGNAGE CLIENT ─── */
  testimonial: {
    show: true,
    client: {
      name:     "Mobilier de France",
      initials: "MF",
      sector:   "Ameublement · Réseau multi-clients · Suivi dossiers & collecte documentaire"
    },
    built: [
      { icon: "🤖", title: "Bot collecte et suivi de dossier",       desc: "Qualification automatique des demandes, relances structurées et suivi en temps réel — même logique que la collecte mensuelle de documents comptables" },
      { icon: "📱", title: "Application mobile terrain",              desc: "Suivi d'interventions sur réseau distribué — en production, cohérence avec la gestion multi-clients d'un cabinet comptable" }
    ],
    quote:   "Olivier Bouteiller peut témoigner directement de la qualité de notre travail et de la valeur concrète apportée à leur organisation multi-sites.",
    contact: "Olivier Bouteiller · Référence client Mobilier de France",
    note:    "Coordonnées LinkedIn et téléphone disponibles sur demande"
  },

  /* ─── SLIDE 6 — CONTACT ─── */
  cta: {
    title:    "Prochaine étape",
    subtitle: "30 minutes pour une démo live : collecte de documents automatisée, calendrier fiscal personnalisé et onboarding guidé sur vos vrais profils clients",
    chips: [
      "📅 Démo sur vos profils clients réels",
      "⚡ 1er bot expertise comptable de France",
      "📂 Collecte documents + rappels automatiques",
      "🚀 Déploiement en 4 semaines"
    ],
    contact: {
      name:   "Nicolas Bayonne",
      role:   "Fondateur H'appi",
      email:  "nbayonne76@gmail.com",
      email2: "contact@happi-bot.com",
      site:   "happi-bot.com"
    }
  }

};
