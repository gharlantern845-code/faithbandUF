// =========================================
// 1. MULTI-LANGUAGE DICTIONARY (EN, SV, ES, RU)
// =========================================
const translations = {
  en: {
    nav_home: "Home",
    nav_shop: "Shop",
    nav_about: "About & Locations",
    nav_contact: "Contact",
    nav_cart: "Cart",
    hero_eyebrow: "FAITH \u00A0\u2022\u00A0 HOPE \u00A0\u2022\u00A0 LOVE",
    hero_title_1: "Carry Your",
    hero_title_2: "Faith.",
    hero_subtitle: "Christian bracelets designed to keep faith close to you,<br />wherever you go.",
    hero_cta: "Explore Collection",
    hero_secondary: "Discover our story",
    scroll_text: "SCROLL",
    val1_title: "Faith First",
    val1_desc: "Inspired by Christian faith and tradition.",
    val2_title: "Made With Care",
    val2_desc: "Every detail is chosen with purpose.",
    val3_title: "Meaningful Gifts",
    val3_desc: "Something special for yourself or someone you love.",
    col_eyebrow: "OUR COLLECTION",
    col_title: "Bracelets With Meaning",
    col_subtitle: "Discover our collection of Christian bracelets.",
    col_cta: "VIEW ALL BRACELETS",
    quote_text: "\u201CLet your faith be bigger than your fears.\u201D",
    story_eyebrow: "OUR STORY",
    story_title_1: "More Than A Bracelet.",
    story_title_2: "A Reminder.",
    story_p1: "At Faith Band UF, we believe that faith is something you can carry with you every day.",
    story_p2: "Our goal is to offer bracelets that are meaningful, personal and made to become part of your journey.",
    story_b1: "Faith inspired",
    story_b2: "Thoughtfully selected",
    story_b3: "Made for meaningful moments",
    footer_title: "Keep Your Faith Close.",
    footer_subtitle: "Have a question or want to send an order request? Reach out to us.",
    footer_cta: "Contact Us",
    footer_tagline: "Faith \u00A0\u2022 Hope \u00A0\u2022 Love",
    charity_eyebrow: "OUR MISSION",
    charity_title: "Our Mission & Values",
    charity_heading: "In-Person Donations Only",
    charity_desc: "Any donations we make happen only in person at sales events—never as automatic online checkout deductions.",
    modal_col_title: "Bracelets",
    modal_col_sub: "Explore our collection styles below:",
    bracelet_1_name: "Faith Cross Band",
    bracelet_2_name: "Hope & Grace Band",
    add_to_cart: "Add to Cart",
    cart_remove: "Remove",
    coming_soon: "Coming Soon",
    contact_eyebrow: "GET IN TOUCH",
    contact_instruction: "We would love to hear from you. Reach out to us using the details below or send a message directly:",
    contact_email_label: "Email:",
    contact_info_label: "Business Info:",
    form_email_label: "Your email:",
    form_message_label: "Your message:",
    form_send_btn: "Send &nbsp;&rarr;",
    form_sending: "Sending...",
    form_error: "Could not send message. Please try again or email Faithbanduf@outlook.com.",
    about_eyebrow: "WHO WE ARE",
    about_title: "About Faith Band UF",
    about_subtitle: "A student enterprise (Ung Företagsamhet) in Sweden creating Christian bracelets as a daily reminder of faith, hope, and love.",
    mission_1_title: "Our Vision",
    mission_1_desc: "We started Faith Band UF with a simple idea: faith is something you can carry into everyday life. Wearing a cross bracelet can serve as a personal reminder of your values.",
    mission_2_title: "Community & Values",
    mission_2_desc: "We aim to run our UF enterprise with honesty, care, and respect for our customers and local community.",
    loc_eyebrow: "MEET US IN PERSON",
    loc_title: "Where We Are Going To Be",
    loc_subtitle: "Visit us in person, meet our team, and ask questions on these upcoming December dates.",
    loc_date_1: "SATURDAY, DECEMBER 12",
    loc_date_2: "SUNDAY, DECEMBER 13",
    loc_date_3: "SATURDAY, DECEMBER 19",
    loc_date_4: "SUNDAY, DECEMBER 20",
    loc_1_title: "Exhibitor Booth / Event",
    loc_2_title: "Exhibitor Booth / Event",
    loc_3_title: "Exhibitor Booth / Event",
    loc_4_title: "Exhibitor Booth / Event",
    loc_place_tba: "Location to be announced soon",
    loc_1_desc: "Stop by on Saturday, December 12 to view our collection and ask questions in person.",
    loc_2_desc: "Visit us on Sunday, December 13 to see our bracelets and meet the team in person.",
    loc_3_desc: "Meet us on Saturday, December 19 for a personal look at our collection and UF project.",
    loc_4_desc: "Stop by on Sunday, December 20 before the holidays to find meaningful gifts in person.",
    back_home: "Back to Home",
    legal_terms_link: "Terms & Conditions",
    legal_returns_link: "14-Day Return Policy",
    legal_privacy_link: "Privacy & GDPR",
    legal_company_info: "Faith Band UF \u2022 Student Enterprise (Ung Företagsamhet), Sweden \u2022 Email: Faithbanduf@outlook.com",
    legal_modal_eyebrow: "CUSTOMER INFORMATION",
    legal_modal_title: "Store Policies & Legal Info",
    terms_h: "1. General & Company Information",
    terms_p1: "Faith Band UF is a student enterprise within Ung Företagsamhet (UF) in Sweden. Prices are shown in SEK (kr). UF companies operate as practice enterprises without VAT (moms).",
    terms_h2: "2. Order Requests, Payment & Delivery",
    terms_p2: "Submitting the checkout form sends an order request to Faith Band UF; an order is confirmed once we reply with payment and delivery confirmation. Please be 18 or older, or have a parent/guardian's permission, to place an order.",
    returns_h: "14-Day Right of Withdrawal (Ångerrätt)",
    returns_p1: "Under the Swedish Distance Contracts Act (Distansavtalslagen), consumers generally have 14 days from receiving goods bought at a distance to cancel without giving a reason, subject to statutory exceptions.",
    returns_p2: "To cancel or ask about a return, email Faithbanduf@outlook.com with your order details. Returned items should be unused and in original condition; statutory rules apply for return shipping and defective items.",
    privacy_h: "Privacy Policy & GDPR",
    privacy_p1: "Faith Band UF processes personal data in accordance with the EU General Data Protection Regulation (GDPR). Your full name, email, street address, postal code & city, and phone number are saved locally in your browser (localStorage) for convenience and sent via Formspree to Faithbanduf@outlook.com solely to handle your order or inquiry.",
    privacy_p2: "We do not sell personal data to third parties for marketing. Browser localStorage is also used to remember your selected language and cookie notice choice. Contact Faithbanduf@outlook.com if you have questions about your data.",
    cart_eyebrow: "YOUR BAG",
    cart_title: "Shopping Cart",
    cart_empty: "Your cart is currently empty.",
    cart_shipping_label: "Shipping:",
    cart_total_label: "Total:",
    cart_browse_btn: "View Collection",
    checkout_step1: "1. Delivery & Contact Details",
    checkout_name_label: "Full Name",
    checkout_email_label: "Email",
    checkout_address_label: "Street Address",
    checkout_postal_label: "Postal Code & City",
    checkout_phone_label: "Phone Number",
    checkout_continue_btn: "Continue to Payment Option",
    checkout_missing_fields: "Please enter your full name, valid email, street address, postal code & city, and phone number before choosing a payment option.",
    checkout_step2: "2. Preferred Payment Method",
    pay_swish: "Swish \u2022 123-717 69 02 (QR shown after submitting)",
    pay_in_person: "In-Person / Event Payment",
    send_order_btn: "Send Order Request &nbsp;&rarr;",
    mistake_eyebrow: "SUBMITTED",
    mistake_title: "Request Sent",
    swish_pay_hint: "Pay via Swish using QR code or number 123-717 69 02 (after submitting your order request):",
    swish_number_label: "Swish Number:",
    copy_swish_btn: "Copy Swish Nr",
    swish_copied: "Copied 123-717 69 02 to clipboard.",
    mistake_desc: "Made a mistake in your details? Contact us right away at:",
    mistake_copy_btn: "Copy Email",
    mistake_copied: "Copied Faithbanduf@outlook.com to clipboard.",
    mistake_contact_btn: "Email Us &nbsp;&rarr;",
    cookie_text: "We use essential browser storage (localStorage) to remember your language preference, checkout fields, and notice choice.",
    cookie_accept: "Accept"
  },
  sv: {
    nav_home: "Hem",
    nav_shop: "Butik",
    nav_about: "Om Oss & Platser",
    nav_contact: "Kontakt",
    nav_cart: "Varukorg",
    hero_eyebrow: "TRO \u00A0\u2022\u00A0 HOPP \u00A0\u2022\u00A0 KÄRLEK",
    hero_title_1: "Bär Din",
    hero_title_2: "Tro.",
    hero_subtitle: "Kristna armband designade för att hålla tron nära dig,<br />vart du än går.",
    hero_cta: "Utforska Kollektionen",
    hero_secondary: "Upptäck vår historia",
    scroll_text: "SKROLLA",
    val1_title: "Tron Först",
    val1_desc: "Inspirerad av kristen tro och tradition.",
    val2_title: "Gjorda Med Omsorg",
    val2_desc: "Varje detalj är vald med mening.",
    val3_title: "Meningsfulla Gåvor",
    val3_desc: "Något speciellt för dig själv eller någon du älskar.",
    col_eyebrow: "VÅR KOLLEKTION",
    col_title: "Armband Med Mening",
    col_subtitle: "Upptäck vår kollektion av kristna armband.",
    col_cta: "VISA ALLA ARMBAND",
    quote_text: "\u201DLåt din tro vara större än dina rädslor.\u201D",
    story_eyebrow: "VÅR HISTORIA",
    story_title_1: "Mer Än Ett Armband.",
    story_title_2: "En Påminnelse.",
    story_p1: "På Faith Band UF tror vi att tro är något du kan bära med dig varje dag.",
    story_p2: "Vårt mål är att erbjuda armband som är meningsfulla, personliga och skapade för att bli en del av din resa.",
    story_b1: "Inspirerade av tron",
    story_b2: "Omtänksamt utvalda",
    story_b3: "Skapade för meningsfulla stunder",
    footer_title: "Håll Din Tro Nära.",
    footer_subtitle: "Har du en fråga eller vill skicka en beställningsförfrågan? Hör av dig.",
    footer_cta: "Kontakta Oss",
    footer_tagline: "Tro \u00A0\u2022 Hopp \u00A0\u2022 Kärlek",
    charity_eyebrow: "VÅRT UPPDRAG",
    charity_title: "Vårt Uppdrag & Värderingar",
    charity_heading: "Donationer Endast På Plats",
    charity_desc: "Eventuella donationer sker endast på plats vid försäljningstillfällen—aldrig som automatiska avdrag i webbkassan.",
    modal_col_title: "Armband",
    modal_col_sub: "Utforska våra kollektionsstilar nedan:",
    bracelet_1_name: "Troskors Armband",
    bracelet_2_name: "Hopp & Nåd Armband",
    add_to_cart: "Lägg i Varukorg",
    cart_remove: "Ta bort",
    coming_soon: "Kommer Snart",
    contact_eyebrow: "KONTAKTA OSS",
    contact_instruction: "Vi hör gärna från dig. Kontakta oss via uppgifterna nedan eller skicka ett meddelande direkt:",
    contact_email_label: "E-post:",
    contact_info_label: "Företagsinformation:",
    form_email_label: "Din e-post:",
    form_message_label: "Ditt meddelande:",
    form_send_btn: "Skicka &nbsp;&rarr;",
    form_sending: "Skickar...",
    form_error: "Kunde inte skicka meddelandet. Försök igen eller mejla Faithbanduf@outlook.com.",
    about_eyebrow: "VILKA VI ÄR",
    about_title: "Om Faith Band UF",
    about_subtitle: "Ett UF-företag (Ung Företagsamhet) i Sverige som skapar kristna armband som en daglig påminnelse om tro, hopp och kärlek.",
    mission_1_title: "Vår Vision",
    mission_1_desc: "Vi startade Faith Band UF med en enkel idé: tro är något du kan bära med dig i vardagen. Ett korsarmband kan vara en personlig påminnelse om dina värderingar.",
    mission_2_title: "Gemenskap & Värderingar",
    mission_2_desc: "Vi vill driva vårt UF-företag med ärlighet, omtanke och respekt för våra kunder och vår omgivning.",
    loc_eyebrow: "TRÄFFA OSS PÅ PLATS",
    loc_title: "Var Vi Kommer Att Vara",
    loc_subtitle: "Kom och se våra armband på plats, träffa teamet och ställ frågor under dessa decemberdagar.",
    loc_date_1: "LÖRDAG 12 DECEMBER",
    loc_date_2: "SÖNDAG 13 DECEMBER",
    loc_date_3: "LÖRDAG 19 DECEMBER",
    loc_date_4: "SÖNDAG 20 DECEMBER",
    loc_1_title: "Utställarplats / Event",
    loc_2_title: "Utställarplats / Event",
    loc_3_title: "Utställarplats / Event",
    loc_4_title: "Utställarplats / Event",
    loc_place_tba: "Plats meddelas inom kort",
    loc_1_desc: "Kom förbi lördag 12 december för att se kollektionen och ställa frågor på plats.",
    loc_2_desc: "Besök oss söndag 13 december för att se armbanden och träffa teamet på plats.",
    loc_3_desc: "Träffa oss lördag 19 december och ta en närmare titt på kollektionen och vårt UF-projekt.",
    loc_4_desc: "Kom förbi söndag 20 december inför helgerna för att hitta meningsfulla gåvor på plats.",
    back_home: "Tillbaka till Startsidan",
    legal_terms_link: "Köpvillkor",
    legal_returns_link: "14 Dagars Ångerrätt",
    legal_privacy_link: "Integritet & GDPR",
    legal_company_info: "Faith Band UF \u2022 UF-företag (Ung Företagsamhet), Sverige \u2022 E-post: Faithbanduf@outlook.com",
    legal_modal_eyebrow: "KUNDINFORMATION",
    legal_modal_title: "Butiksvillkor & Juridisk Information",
    terms_h: "1. Allmänt & Företagsinformation",
    terms_p1: "Faith Band UF är ett UF-företag inom Ung Företagsamhet i Sverige. Priser anges i SEK (kr). UF-företag drivs som övningsföretag utan moms.",
    terms_h2: "2. Beställningsförfrågan, Betalning & Leverans",
    terms_p2: "När du skickar kassaformuläret sänds en beställningsförfrågan till Faith Band UF; beställningen är bekräftad när vi återkopplar med betalnings- och leveransbekräftelse. Du bör vara minst 18 år eller ha målsmans godkännande.",
    returns_h: "14 Dagars Ångerrätt",
    returns_p1: "Enligt lagen om distansavtal och avtal utanför affärslokaler har konsumenter i regel 14 dagars ångerrätt från mottagandet vid distansköp, med undantag enligt lag.",
    returns_p2: "Mejla Faithbanduf@outlook.com med dina orderuppgifter för att ångra eller fråga om retur. Varan ska vara oanvänd och i originalskick; lagstadgade regler gäller för returfrakt och felaktiga varor.",
    privacy_h: "Integritetspolicy & GDPR",
    privacy_p1: "Faith Band UF behandlar personuppgifter enligt EU:s dataskyddsförordning (GDPR). Ditt fullständiga namn, din e-post, gatuadress, postnummer & ort samt ditt telefonnummer sparas lokalt i din webbläsare (localStorage) för smidighet och skickas via Formspree till Faithbanduf@outlook.com enbart för att hantera din förfrågan.",
    privacy_p2: "Vi säljer inte personuppgifter till tredje part för marknadsföring. Lokal lagring i webbläsaren används även för att spara valt språk och besked om lagring. Kontakta Faithbanduf@outlook.com vid frågor om dina uppgifter.",
    cart_eyebrow: "DIN VARUKORG",
    cart_title: "Varukorg",
    cart_empty: "Din varukorg är tom just nu.",
    cart_shipping_label: "Frakt:",
    cart_total_label: "Totalt:",
    cart_browse_btn: "Visa Kollektionen",
    checkout_step1: "1. Leverans- & Kontaktuppgifter",
    checkout_name_label: "För- och Efternamn",
    checkout_email_label: "E-post",
    checkout_address_label: "Gatuadress",
    checkout_postal_label: "Postnummer & Ort",
    checkout_phone_label: "Telefonnummer",
    checkout_continue_btn: "Fortsätt till Betalningsalternativ",
    checkout_missing_fields: "Fyll i för- och efternamn, giltig e-post, gatuadress, postnummer & ort samt telefonnummer innan du väljer betalningsalternativ.",
    checkout_step2: "2. Önskat Betalningsalternativ",
    pay_swish: "Swish \u2022 123-717 69 02 (QR visas efter skickad förfrågan)",
    pay_in_person: "Betalning På Plats / Event",
    send_order_btn: "Skicka Beställningsförfrågan &nbsp;&rarr;",
    mistake_eyebrow: "SKICKAT",
    mistake_title: "Förfrågan Skickad",
    swish_pay_hint: "Betala via Swish med QR-kod eller nummer 123-717 69 02 (efter att du skickat beställningsförfrågan):",
    swish_number_label: "Swish-nummer:",
    copy_swish_btn: "Kopiera Swish-nr",
    swish_copied: "Kopierade 123-717 69 02 till urklipp.",
    mistake_desc: "Gjort ett misstag i uppgifterna? Kontakta oss direkt på:",
    mistake_copy_btn: "Kopiera E-post",
    mistake_copied: "Kopierade Faithbanduf@outlook.com till urklipp.",
    mistake_contact_btn: "Mejla Oss &nbsp;&rarr;",
    cookie_text: "Vi använder nödvändig lokal lagring (localStorage) för att spara språkval, kassafält och ditt val i detta besked.",
    cookie_accept: "Godkänn"
  },
  es: {
    nav_home: "Inicio",
    nav_shop: "Tienda",
    nav_about: "Nosotros y Lugares",
    nav_contact: "Contacto",
    nav_cart: "Carrito",
    hero_eyebrow: "FE \u00A0\u2022\u00A0 ESPERANZA \u00A0\u2022\u00A0 AMOR",
    hero_title_1: "Lleva Tu",
    hero_title_2: "Fe.",
    hero_subtitle: "Pulseras cristianas diseñadas para mantener la fe cerca de ti,<br />dondequiera que vayas.",
    hero_cta: "Explorar Colección",
    hero_secondary: "Descubre nuestra historia",
    scroll_text: "DESPLAZAR",
    val1_title: "La Fe Primero",
    val1_desc: "Inspirado en la fe y tradición cristiana.",
    val2_title: "Hecho Con Cuidado",
    val2_desc: "Cada detalle se elige con propósito.",
    val3_title: "Regalos Significativos",
    val3_desc: "Algo especial para ti o para alguien que amas.",
    col_eyebrow: "NUESTRA COLECCIÓN",
    col_title: "Pulseras Con Significado",
    col_subtitle: "Descubre nuestra colección de pulseras cristianas.",
    col_cta: "VER TODAS LAS PULSERAS",
    quote_text: "\u201CDeja que tu fe sea más grande que tus miedos.\u201D",
    story_eyebrow: "NUESTRA HISTORIA",
    story_title_1: "Más Que Una Pulsera.",
    story_title_2: "Un Recordatorio.",
    story_p1: "En Faith Band UF, creemos que la fe es algo que puedes llevar contigo todos los días.",
    story_p2: "Nuestro objetivo es ofrecer pulseras que sean significativas, personales y hechas para ser parte de tu camino.",
    story_b1: "Inspirado en la fe",
    story_b2: "Seleccionado con cuidado",
    story_b3: "Hecho para momentos especiales",
    footer_title: "Mantén Tu Fe Cerca.",
    footer_subtitle: "¿Tienes alguna pregunta o quieres enviar una solicitud de pedido? Escríbenos.",
    footer_cta: "Contáctanos",
    footer_tagline: "Fe \u00A0\u2022 Esperanza \u00A0\u2022 Amor",
    charity_eyebrow: "NUESTRA MISIÓN",
    charity_title: "Nuestra Misión y Valores",
    charity_heading: "Donaciones Solo En Persona",
    charity_desc: "Cualquier donación se realiza únicamente en persona en eventos de venta, nunca mediante cargos automáticos en línea.",
    modal_col_title: "Pulseras",
    modal_col_sub: "Explora nuestros estilos de colección a continuación:",
    bracelet_1_name: "Pulsera Cruz de Fe",
    bracelet_2_name: "Pulsera Esperanza y Gracia",
    add_to_cart: "Añadir al Carrito",
    cart_remove: "Quitar",
    coming_soon: "Próximamente",
    contact_eyebrow: "PONTE EN CONTACTO",
    contact_instruction: "Nos encantaría saber de ti. Comunícate con nosotros usando los detalles a continuación o envía un mensaje directamente:",
    contact_email_label: "Correo:",
    contact_info_label: "Información comercial:",
    form_email_label: "Tu correo:",
    form_message_label: "Tu mensaje:",
    form_send_btn: "Enviar &nbsp;&rarr;",
    form_sending: "Enviando...",
    form_error: "No se pudo enviar el mensaje. Inténtalo de nuevo o escribe a Faithbanduf@outlook.com.",
    about_eyebrow: "QUIÉNES SOMOS",
    about_title: "Sobre Faith Band UF",
    about_subtitle: "Una empresa estudiantil (Ung Företagsamhet) en Suecia que crea pulseras cristianas como recordatorio diario de fe, esperanza y amor.",
    mission_1_title: "Nuestra Visión",
    mission_1_desc: "Comenzamos Faith Band UF con una idea sencilla: la fe acompaña la vida cotidiana. Llevar una pulsera de cruz puede ser un recordatorio personal de tus valores.",
    mission_2_title: "Comunidad y Valores",
    mission_2_desc: "Buscamos dirigir nuestra empresa UF con honestidad, cuidado y respeto hacia nuestros clientes y comunidad.",
    loc_eyebrow: "CONÓCENOS EN PERSONA",
    loc_title: "Dónde Estaremos",
    loc_subtitle: "Visítanos en persona, conoce al equipo y haz preguntas en estas fechas de diciembre.",
    loc_date_1: "SÁBADO, 12 DE DICIEMBRE",
    loc_date_2: "DOMINGO, 13 DE DICIEMBRE",
    loc_date_3: "SÁBADO, 19 DE DICIEMBRE",
    loc_date_4: "DOMINGO, 20 DE DICIEMBRE",
    loc_1_title: "Puesto Expositor / Evento",
    loc_2_title: "Puesto Expositor / Evento",
    loc_3_title: "Puesto Expositor / Evento",
    loc_4_title: "Puesto Expositor / Evento",
    loc_place_tba: "Ubicación por anunciar pronto",
    loc_1_desc: "Pasa el sábado 12 de diciembre para ver la colección y preguntar en persona.",
    loc_2_desc: "Visítanos el domingo 13 de diciembre para ver las pulseras y conocer al equipo.",
    loc_3_desc: "Encuéntranos el sábado 19 de diciembre para conocer la colección y nuestro proyecto UF.",
    loc_4_desc: "Pasa el domingo 20 de diciembre antes de las fiestas para encontrar regalos en persona.",
    back_home: "Volver al Inicio",
    legal_terms_link: "Términos y Condiciones",
    legal_returns_link: "Devoluciones (14 Días)",
    legal_privacy_link: "Privacidad y RGPD",
    legal_company_info: "Faith Band UF \u2022 Empresa Estudiantil (Ung Företagsamhet), Suecia \u2022 Correo: Faithbanduf@outlook.com",
    legal_modal_eyebrow: "INFORMACIÓN AL CLIENTE",
    legal_modal_title: "Políticas de la Tienda e Información Legal",
    terms_h: "1. Información General y de la Empresa",
    terms_p1: "Faith Band UF es una empresa estudiantil dentro de Ung Företagsamhet (UF) en Suecia. Los precios se muestran en SEK (kr). Las empresas UF operan como empresas de práctica sin IVA (moms).",
    terms_h2: "2. Solicitudes de Pedido, Pago y Entrega",
    terms_p2: "Al enviar el formulario de compra se remite una solicitud de pedido a Faith Band UF; el pedido queda confirmado cuando respondemos con la confirmación de pago y entrega. Debes tener 18 años o más o contar con permiso de un padre/tutor.",
    returns_h: "Derecho de Desistimiento de 14 Días",
    returns_p1: "Según la normativa sueca de contratos a distancia, los consumidores suelen contar con 14 días desde la recepción para cancelar sin dar motivo, salvo excepciones legales.",
    returns_p2: "Escribe a Faithbanduf@outlook.com con los datos de tu pedido para cancelar o consultar devoluciones. Los artículos deben estar sin usar y en su estado original; aplican las normas legales sobre envío de devolución y defectos.",
    privacy_h: "Política de Privacidad y RGPD",
    privacy_p1: "Faith Band UF trata los datos personales conforme al RGPD de la UE. Tu nombre completo, correo, dirección, código postal y ciudad, y teléfono se guardan localmente en tu navegador (localStorage) por comodidad y se envían mediante Formspree a Faithbanduf@outlook.com únicamente para gestionar tu pedido o consulta.",
    privacy_p2: "No vendemos datos personales a terceros para marketing. El almacenamiento local del navegador también recuerda tu idioma y aviso de almacenamiento. Contacta a Faithbanduf@outlook.com ante dudas sobre tus datos.",
    cart_eyebrow: "TU BOLSA",
    cart_title: "Carrito de Compras",
    cart_empty: "Tu carrito está vacío por ahora.",
    cart_shipping_label: "Envío:",
    cart_total_label: "Total:",
    cart_browse_btn: "Ver Colección",
    checkout_step1: "1. Datos de Entrega y Contacto",
    checkout_name_label: "Nombre Completo",
    checkout_email_label: "Correo",
    checkout_address_label: "Dirección",
    checkout_postal_label: "Código Postal y Ciudad",
    checkout_phone_label: "Teléfono",
    checkout_continue_btn: "Continuar a Opción de Pago",
    checkout_missing_fields: "Escribe tu nombre completo, correo válido, dirección, código postal y ciudad, y teléfono antes de elegir una opción de pago.",
    checkout_step2: "2. Opción de Pago Preferida",
    pay_swish: "Swish \u2022 123-717 69 02 (QR mostrado tras enviar)",
    pay_in_person: "Pago En Persona / Evento",
    send_order_btn: "Enviar Solicitud de Pedido &nbsp;&rarr;",
    mistake_eyebrow: "ENVIADO",
    mistake_title: "Solicitud Enviada",
    swish_pay_hint: "Paga por Swish con el código QR o el número 123-717 69 02 (tras enviar tu solicitud de pedido):",
    swish_number_label: "Número Swish:",
    copy_swish_btn: "Copiar Swish",
    swish_copied: "Se copió 123-717 69 02 al portapapeles.",
    mistake_desc: "¿Cometiste un error en tus datos? Contáctanos de inmediato en:",
    mistake_copy_btn: "Copiar Correo",
    mistake_copied: "Se copió Faithbanduf@outlook.com al portapapeles.",
    mistake_contact_btn: "Escríbenos &nbsp;&rarr;",
    cookie_text: "Usamos almacenamiento local esencial (localStorage) para recordar tu idioma, campos de compra y este aviso.",
    cookie_accept: "Aceptar"
  },
  ru: {
    nav_home: "Главная",
    nav_shop: "Магазин",
    nav_about: "О Нас и Места",
    nav_contact: "Контакты",
    nav_cart: "Корзина",
    hero_eyebrow: "ВЕРА \u00A0\u2022\u00A0 НАДЕЖДА \u00A0\u2022\u00A0 ЛЮБОВЬ",
    hero_title_1: "Несите Свою",
    hero_title_2: "Веру.",
    hero_subtitle: "Христианские браслеты, созданные, чтобы хранить веру рядом,<br />куда бы вы ни отправились.",
    hero_cta: "Смотреть Коллекцию",
    hero_secondary: "Узнать нашу историю",
    scroll_text: "ВНИЗ",
    val1_title: "Вера Прежде Всего",
    val1_desc: "Вдохновлено христианской верой и традициями.",
    val2_title: "Сделано С Заботой",
    val2_desc: "Каждая деталь выбрана со смыслом.",
    val3_title: "Значимые Подарки",
    val3_desc: "Нечто особенное для себя или того, кого вы любите.",
    col_eyebrow: "НАША КОЛЛЕКЦИЯ",
    col_title: "Браслеты Со Смыслом",
    col_subtitle: "Откройте для себя коллекцию христианских браслетов.",
    col_cta: "СМОТРЕТЬ ВСЕ БРАСЛЕТЫ",
    quote_text: "\u201CПусть ваша вера будет больше ваших страхов.\u201D",
    story_eyebrow: "НАША ИСТОРИЯ",
    story_title_1: "Больше Чем Браслет.",
    story_title_2: "Напоминание.",
    story_p1: "В Faith Band UF мы верим, что вера — это то, что можно носить с собой каждый день.",
    story_p2: "Наша цель — предлагать браслеты, которые станут личной и важной частью вашего пути.",
    story_b1: "Вдохновлено верой",
    story_b2: "Тщательно отобрано",
    story_b3: "Создано для особых моментов",
    footer_title: "Храните Веру Рядом.",
    footer_subtitle: "Есть вопрос или хотите отправить запрос на заказ? Напишите нам.",
    footer_cta: "Связаться с Нами",
    footer_tagline: "Вера \u00A0\u2022 Надежда \u00A0\u2022 Любовь",
    charity_eyebrow: "НАША МИССИЯ",
    charity_title: "Наша Миссия и Ценности",
    charity_heading: "Пожертвования Только Лично",
    charity_desc: "Возможные пожертвования передаются только лично при продажах на мероприятиях, а не автоматически при оформлении заказа.",
    modal_col_title: "Браслеты",
    modal_col_sub: "Ознакомьтесь с нашими стилями коллекции ниже:",
    bracelet_1_name: "Браслет Крест Веры",
    bracelet_2_name: "Браслет Надежда и Благодать",
    add_to_cart: "В Корзину",
    cart_remove: "Удалить",
    coming_soon: "Скоро В Продаже",
    contact_eyebrow: "СВЯЗАТЬСЯ С НАМИ",
    contact_instruction: "Мы будем рады ответить на ваши вопросы. Свяжитесь с нами по контактам ниже или отправьте сообщение напрямую:",
    contact_email_label: "Эл. почта:",
    contact_info_label: "О компании:",
    form_email_label: "Ваш email:",
    form_message_label: "Ваше сообщение:",
    form_send_btn: "Отправить &nbsp;&rarr;",
    form_sending: "Отправка...",
    form_error: "Не удалось отправить сообщение. Попробуйте снова или напишите на Faithbanduf@outlook.com.",
    about_eyebrow: "КТО МЫ",
    about_title: "О Faith Band UF",
    about_subtitle: "Студенческое предприятие (Ung Företagsamhet) в Швеции, создающее христианские браслеты как ежедневное напоминание о вере, надежде и любви.",
    mission_1_title: "Наше Видение",
    mission_1_desc: "Мы основали Faith Band UF с простой идеей: вера сопровождает повседневную жизнь. Браслет с крестом может быть личным напоминанием о ваших ценностях.",
    mission_2_title: "Сообщество и Ценности",
    mission_2_desc: "Мы стремимся вести наше предприятие UF честно, бережно и с уважением к покупателям и сообществу.",
    loc_eyebrow: "ВСТРЕТЬТЕ НАС ЛИЧНО",
    loc_title: "Где Мы Будем Находиться",
    loc_subtitle: "Приходите посмотреть браслеты вживую, познакомиться с командой и задать вопросы в эти декабрьские даты.",
    loc_date_1: "СУББОТА, 12 ДЕКАБРЯ",
    loc_date_2: "ВОСКРЕСЕНЬЕ, 13 ДЕКАБРЯ",
    loc_date_3: "СУББОТА, 19 ДЕКАБРЯ",
    loc_date_4: "ВОСКРЕСЕНЬЕ, 20 ДЕКАБРЯ",
    loc_1_title: "Выставочное Место / Мероприятие",
    loc_2_title: "Выставочное Место / Мероприятие",
    loc_3_title: "Выставочное Место / Мероприятие",
    loc_4_title: "Выставочное Место / Мероприятие",
    loc_place_tba: "Место будет объявлено скоро",
    loc_1_desc: "Загляните в субботу, 12 декабря, чтобы посмотреть коллекцию и задать вопросы лично.",
    loc_2_desc: "Приходите в воскресенье, 13 декабря, чтобы увидеть браслеты и познакомиться с командой.",
    loc_3_desc: "Встретимся в субботу, 19 декабря, чтобы рассмотреть коллекцию и наш проект UF.",
    loc_4_desc: "Загляните в воскресенье, 20 декабря, перед праздниками, чтобы выбрать подарки лично.",
    back_home: "Вернуться на Главную",
    legal_terms_link: "Условия Покупки",
    legal_returns_link: "Возврат (14 Дней)",
    legal_privacy_link: "Конфиденциальность и GDPR",
    legal_company_info: "Faith Band UF \u2022 Студенческое предприятие (Ung Företagsamhet), Швеция \u2022 Email: Faithbanduf@outlook.com",
    legal_modal_eyebrow: "ИНФОРМАЦИЯ ДЛЯ ПОКУПАТЕЛЕЙ",
    legal_modal_title: "Правила Магазина и Правовая Информация",
    terms_h: "1. Общая информация о компании",
    terms_p1: "Faith Band UF является студенческим предприятием в рамках Ung Företagsamhet (UF) в Швеции. Цены указаны в SEK (kr). Компании UF работают как учебные предприятия без НДС (moms).",
    terms_h2: "2. Запросы на заказ, оплата и доставка",
    terms_p2: "Отправка формы заказа направляет запрос в Faith Band UF; заказ считается подтверждённым после нашего ответа с подтверждением оплаты и доставки. Покупателю должно быть от 18 лет или требуется разрешение родителей/опекунов.",
    returns_h: "Право на возврат в течение 14 дней",
    returns_p1: "Согласно шведскому закону о дистанционной торговле, у покупателей обычно есть 14 дней с момента получения товара для отказа от покупки без объяснения причин, за исключением предусмотренных законом случаев.",
    returns_p2: "Напишите на Faithbanduf@outlook.com с данными заказа для отмены или возврата. Товар должен быть неиспользованным и в исходном виде; действуют законные правила об оплате обратной доставки и браке.",
    privacy_h: "Политика конфиденциальности и GDPR",
    privacy_p1: "Faith Band UF обрабатывает персональные данные в соответствии с GDPR ЕС. Ваши имя и фамилия, email, улица, почтовый индекс и город, а также телефон сохраняются локально в браузере (localStorage) для удобства и отправляются через Formspree на Faithbanduf@outlook.com исключительно для обработки заказа или обращения.",
    privacy_p2: "Мы не продаём персональные данные третьим лицам для маркетинга. Локальное хранилище браузера также сохраняет выбранный язык и отметку уведомления. По вопросам о данных пишите на Faithbanduf@outlook.com.",
    cart_eyebrow: "ВАША КОРЗИНА",
    cart_title: "Корзина",
    cart_empty: "Ваша корзина пока пуста.",
    cart_shipping_label: "Доставка:",
    cart_total_label: "Итого:",
    cart_browse_btn: "Смотреть Коллекцию",
    checkout_step1: "1. Доставка и Контакты",
    checkout_name_label: "Имя и Фамилия",
    checkout_email_label: "Эл. почта",
    checkout_address_label: "Улица и дом",
    checkout_postal_label: "Почтовый индекс и город",
    checkout_phone_label: "Телефон",
    checkout_continue_btn: "Перейти к Варианту Оплаты",
    checkout_missing_fields: "Введите имя и фамилию, корректный email, улицу, почтовый индекс и город, а также телефон перед выбором варианта оплаты.",
    checkout_step2: "2. Предпочтительный Вариант Оплаты",
    pay_swish: "Swish \u2022 123-717 69 02 (QR после отправки запроса)",
    pay_in_person: "Оплата Лично / На Мероприятии",
    send_order_btn: "Отправить Запрос на Заказ &nbsp;&rarr;",
    mistake_eyebrow: "ОТПРАВЛЕНО",
    mistake_title: "Запрос Отправлен",
    swish_pay_hint: "Оплатите через Swish по QR-коду или номеру 123-717 69 02 (после отправки запроса на заказ):",
    swish_number_label: "Номер Swish:",
    copy_swish_btn: "Копировать Swish",
    swish_copied: "123-717 69 02 скопирован в буфер обмена.",
    mistake_desc: "Допустили ошибку в данных? Сразу свяжитесь с нами по почте:",
    mistake_copy_btn: "Копировать Почту",
    mistake_copied: "Faithbanduf@outlook.com скопирован в буфер обмена.",
    mistake_contact_btn: "Написать Нам &nbsp;&rarr;",
    cookie_text: "Мы используем базовое локальное хранилище (localStorage) для сохранения языка, полей заказа и этого уведомления.",
    cookie_accept: "Принять"
  }
};

// =========================================
// 2. LANGUAGE SWITCHER LOGIC (WITH PERSISTENCE)
// =========================================
const langButtons = document.querySelectorAll('.lang-btn');

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  localStorage.setItem('faithband_lang', lang);

  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.documentElement.lang = lang;
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedLang = btn.getAttribute('data-lang');
    setLanguage(selectedLang);
  });
});

const savedLang = localStorage.getItem('faithband_lang') || 'en';
setLanguage(savedLang);

// =========================================
// 2B. MOBILE MENU TOGGLE
// =========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

function setMobileMenuOpen(isOpen) {
  if (!mobileMenuBtn || !mobileNav) return;
  mobileMenuBtn.classList.toggle('active', isOpen);
  mobileNav.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
}

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const nextState = !mobileNav.classList.contains('open');
    setMobileMenuOpen(nextState);
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setMobileMenuOpen(false);
    }
  });
}

// =========================================
// 3. MODAL POP-UP LOGIC
// =========================================
function setupModal(modalId, openBtnIds, closeBtnId) {
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeBtnId);

  if (!modal) return;

  openBtnIds.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        modal.classList.add('active');
      });
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

setupModal('contactModal', ['openContactModal'], 'closeContactModal');
setupModal('collectionModal', ['openCollectionModal', 'openCollectionModalHero'], 'closeCollectionModal');
setupModal('charityModal', ['openCharityModal'], 'closeCharityModal');

// =========================================
// 4. LEGAL MODAL TABS & COOKIE BANNER LOGIC
// =========================================
const legalModal = document.getElementById('legalModal');
const closeLegalModal = document.getElementById('closeLegalModal');
const legalTabs = document.querySelectorAll('.legal-tab');
const legalPanes = document.querySelectorAll('.legal-pane');

function openLegalTab(tabName) {
  if (!legalModal) return;
  legalTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-tab') === tabName));
  legalPanes.forEach(p => p.classList.toggle('active', p.id === `tab-${tabName}`));
  legalModal.classList.add('active');
}

document.querySelectorAll('.legal-link-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    openLegalTab(btn.getAttribute('data-legal-tab'));
  });
});

legalTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    openLegalTab(tab.getAttribute('data-tab'));
  });
});

if (closeLegalModal) {
  closeLegalModal.addEventListener('click', () => legalModal.classList.remove('active'));
}

if (legalModal) {
  legalModal.addEventListener('click', (e) => {
    if (e.target === legalModal) legalModal.classList.remove('active');
  });
}

const cookieBanner = document.getElementById('cookieBanner');
const acceptCookiesBtn = document.getElementById('acceptCookiesBtn');
const openPrivacyFromCookie = document.getElementById('openPrivacyFromCookie');

if (cookieBanner) {
  if (localStorage.getItem('faithband_cookies_accepted') === 'true') {
    cookieBanner.classList.add('hidden');
  }

  if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
      localStorage.setItem('faithband_cookies_accepted', 'true');
      cookieBanner.classList.add('hidden');
    });
  }

  if (openPrivacyFromCookie) {
    openPrivacyFromCookie.addEventListener('click', () => {
      openLegalTab('privacy');
    });
  }
}

// =========================================
// 5. SHOPPING CART, FORMSPREE & SWISH MODAL FLOW
// =========================================
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdegqopz";
const STORE_EMAIL = "Faithbanduf@outlook.com";
const SWISH_NUMBER = "123-717 69 02";
const SHIPPING_FEE = 22;

const cartModal = document.getElementById('cartModal');
const closeCartModal = document.getElementById('closeCartModal');
const cartBrowseBtn = document.getElementById('cartBrowseBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartShippingPrice = document.getElementById('cartShippingPrice');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartBadges = document.querySelectorAll('.cart-badge');

const cartCheckoutForm = document.getElementById('cartCheckoutForm');
const checkoutName = document.getElementById('checkoutName');
const checkoutEmail = document.getElementById('checkoutEmail');
const checkoutAddress = document.getElementById('checkoutAddress');
const checkoutPostal = document.getElementById('checkoutPostal');
const checkoutPhone = document.getElementById('checkoutPhone');
const unlockPaymentBtn = document.getElementById('unlockPaymentBtn');
const checkoutValidationMsg = document.getElementById('checkoutValidationMsg');
const checkoutPaymentStep = document.getElementById('checkoutPaymentStep');
const sendOrderBtn = document.getElementById('sendOrderBtn');
const cartSubmitErrorMsg = document.getElementById('cartSubmitErrorMsg');

const mistakeModal = document.getElementById('mistakeModal');
const closeMistakeModal = document.getElementById('closeMistakeModal');
const copySwishNumberBtn = document.getElementById('copySwishNumberBtn');
const copyMistakeEmailBtn = document.getElementById('copyMistakeEmailBtn');
const mistakeCopyStatus = document.getElementById('mistakeCopyStatus');

const contactFormspreeForm = document.getElementById('contactFormspreeForm');
const contactFormspreeSubmit = document.getElementById('contactFormspreeSubmit');
const contactFormStatus = document.getElementById('contactFormStatus');
const contactModalEl = document.getElementById('contactModal');

let cartItems = [];
let paymentUnlocked = false;

if (checkoutName && localStorage.getItem('faithband_name')) {
  checkoutName.value = localStorage.getItem('faithband_name');
}
if (checkoutEmail && localStorage.getItem('faithband_email')) {
  checkoutEmail.value = localStorage.getItem('faithband_email');
}
if (checkoutAddress && localStorage.getItem('faithband_address')) {
  checkoutAddress.value = localStorage.getItem('faithband_address');
}
if (checkoutPostal && localStorage.getItem('faithband_postal')) {
  checkoutPostal.value = localStorage.getItem('faithband_postal');
}
if (checkoutPhone && localStorage.getItem('faithband_phone')) {
  checkoutPhone.value = localStorage.getItem('faithband_phone');
}

function getCurrentLang() {
  return localStorage.getItem('faithband_lang') || 'en';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }
}

function resetPaymentStep() {
  paymentUnlocked = false;
  if (checkoutPaymentStep) checkoutPaymentStep.classList.add('hidden');
  if (sendOrderBtn) sendOrderBtn.classList.add('hidden');
  if (cartSubmitErrorMsg) cartSubmitErrorMsg.textContent = '';
}

function syncCheckoutVisibility() {
  const hasItems = cartItems.length > 0;

  if (!hasItems) {
    resetPaymentStep();
    if (cartCheckoutForm) cartCheckoutForm.classList.add('hidden');
    if (sendOrderBtn) sendOrderBtn.classList.add('hidden');
    if (cartBrowseBtn) cartBrowseBtn.classList.remove('hidden');
    return;
  }

  if (cartCheckoutForm) cartCheckoutForm.classList.remove('hidden');
  if (cartBrowseBtn) cartBrowseBtn.classList.add('hidden');

  if (paymentUnlocked) {
    if (checkoutPaymentStep) checkoutPaymentStep.classList.remove('hidden');
    if (sendOrderBtn) sendOrderBtn.classList.remove('hidden');
  } else {
    if (checkoutPaymentStep) checkoutPaymentStep.classList.add('hidden');
    if (sendOrderBtn) sendOrderBtn.classList.add('hidden');
  }
}

function openMistakeModal() {
  if (mistakeCopyStatus) mistakeCopyStatus.textContent = '';
  if (cartModal) cartModal.classList.remove('active');
  if (contactModalEl) contactModalEl.classList.remove('active');
  if (mistakeModal) mistakeModal.classList.add('active');
}

function renderCart() {
  const lang = getCurrentLang();
  const dict = translations[lang] || translations.en;
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotalKr = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingKr = totalCount > 0 ? SHIPPING_FEE : 0;
  const totalKr = subtotalKr + shippingKr;

  cartBadges.forEach(badge => {
    badge.textContent = String(totalCount);
  });

  if (cartShippingPrice) {
    cartShippingPrice.textContent = `${shippingKr} kr`;
  }

  if (cartTotalPrice) {
    cartTotalPrice.textContent = `${totalKr} kr`;
  }

  if (!cartItemsContainer) return;

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = `<p class="modal-instruction center-text">${dict.cart_empty}</p>`;
    syncCheckoutVisibility();
    return;
  }

  cartItemsContainer.innerHTML = cartItems.map(item => {
    const localizedName = dict[item.nameKey] || item.nameKey;
    return `
      <div class="cart-item-row">
        <div class="cart-item-meta">
          <strong>${localizedName}</strong>
          <span class="cart-item-sub">${item.qty} &times; ${item.price} kr</span>
        </div>
        <button class="cart-remove-btn" data-remove-id="${item.id}">${dict.cart_remove}</button>
      </div>
    `;
  }).join('');

  cartItemsContainer.querySelectorAll('.cart-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const removeId = btn.getAttribute('data-remove-id');
      cartItems = cartItems.filter(item => item.id !== removeId);
      renderCart();
    });
  });

  syncCheckoutVisibility();
}

[checkoutName, checkoutEmail, checkoutAddress, checkoutPostal, checkoutPhone].forEach(inputEl => {
  if (!inputEl) return;
  inputEl.addEventListener('input', () => {
    if (checkoutValidationMsg) checkoutValidationMsg.textContent = '';
    if (paymentUnlocked) resetPaymentStep();
    syncCheckoutVisibility();
  });
});

if (unlockPaymentBtn) {
  unlockPaymentBtn.addEventListener('click', () => {
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;
    const fullName = checkoutName ? checkoutName.value.trim() : '';
    const email = checkoutEmail ? checkoutEmail.value.trim() : '';
    const addr = checkoutAddress ? checkoutAddress.value.trim() : '';
    const postal = checkoutPostal ? checkoutPostal.value.trim() : '';
    const phone = checkoutPhone ? checkoutPhone.value.trim() : '';

    if (!fullName || !isValidEmail(email) || !addr || !postal || !phone) {
      paymentUnlocked = false;
      if (checkoutValidationMsg) {
        checkoutValidationMsg.textContent = dict.checkout_missing_fields;
      }
      syncCheckoutVisibility();
      return;
    }

    localStorage.setItem('faithband_name', fullName);
    localStorage.setItem('faithband_email', email);
    localStorage.setItem('faithband_address', addr);
    localStorage.setItem('faithband_postal', postal);
    localStorage.setItem('faithband_phone', phone);
    if (checkoutValidationMsg) checkoutValidationMsg.textContent = '';

    paymentUnlocked = true;
    syncCheckoutVisibility();
  });
}

if (sendOrderBtn) {
  sendOrderBtn.addEventListener('click', async () => {
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;
    const fullName = checkoutName ? checkoutName.value.trim() : '';
    const email = checkoutEmail ? checkoutEmail.value.trim() : '';
    const addr = checkoutAddress ? checkoutAddress.value.trim() : '';
    const postal = checkoutPostal ? checkoutPostal.value.trim() : '';
    const phone = checkoutPhone ? checkoutPhone.value.trim() : '';

    if (!fullName || !isValidEmail(email) || !addr || !postal || !phone || cartItems.length === 0) {
      resetPaymentStep();
      if (checkoutValidationMsg) {
        checkoutValidationMsg.textContent = dict.checkout_missing_fields;
      }
      syncCheckoutVisibility();
      return;
    }

    const selectedMethodEl = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = selectedMethodEl ? selectedMethodEl.value : `Swish (${SWISH_NUMBER})`;
    const subtotalKr = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalKr = subtotalKr + SHIPPING_FEE;

    const lines = cartItems.map(item => {
      const name = dict[item.nameKey] || item.nameKey;
      return `- ${name} x${item.qty} (${item.price * item.qty} kr)`;
    });

    const messageText = [
      "Order Request - Faith Band UF",
      "",
      "Items:",
      ...lines,
      `Shipping: ${SHIPPING_FEE} kr`,
      `Total: ${totalKr} kr`,
      `Preferred Payment Option: ${paymentMethod}`,
      "",
      "Customer Details:",
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Street Address: ${addr}`,
      `Postal Code & City: ${postal}`,
      `Phone: ${phone}`
    ].join("\n");

    if (cartSubmitErrorMsg) cartSubmitErrorMsg.textContent = '';
    sendOrderBtn.disabled = true;
    sendOrderBtn.textContent = dict.form_sending;

    try {
      const formData = new FormData();
      formData.append('_subject', `Faith Band UF Order Request - ${fullName} (${totalKr} kr)`);
      formData.append('name', fullName);
      formData.append('email', email);
      formData.append('address', addr);
      formData.append('postal_code', postal);
      formData.append('phone', phone);
      formData.append('payment_method', paymentMethod);
      formData.append('shipping', `${SHIPPING_FEE} kr`);
      formData.append('total', `${totalKr} kr`);
      formData.append('message', messageText);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        cartItems = [];
        resetPaymentStep();
        renderCart();
        openMistakeModal();
      } else if (cartSubmitErrorMsg) {
        cartSubmitErrorMsg.textContent = dict.form_error;
      }
    } catch (_) {
      if (cartSubmitErrorMsg) {
        cartSubmitErrorMsg.textContent = dict.form_error;
      }
    } finally {
      sendOrderBtn.disabled = false;
      sendOrderBtn.innerHTML = dict.send_order_btn;
    }
  });
}

if (contactFormspreeForm) {
  contactFormspreeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;

    if (contactFormStatus) contactFormStatus.textContent = '';
    if (contactFormspreeSubmit) {
      contactFormspreeSubmit.disabled = true;
      contactFormspreeSubmit.textContent = dict.form_sending;
    }

    try {
      const response = await fetch(contactFormspreeForm.action || FORMSPREE_ENDPOINT, {
        method: contactFormspreeForm.method || 'POST',
        body: new FormData(contactFormspreeForm),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        contactFormspreeForm.reset();
        openMistakeModal();
      } else if (contactFormStatus) {
        contactFormStatus.textContent = dict.form_error;
      }
    } catch (_) {
      if (contactFormStatus) {
        contactFormStatus.textContent = dict.form_error;
      }
    } finally {
      if (contactFormspreeSubmit) {
        contactFormspreeSubmit.disabled = false;
        contactFormspreeSubmit.innerHTML = dict.form_send_btn;
      }
    }
  });
}

if (closeMistakeModal) {
  closeMistakeModal.addEventListener('click', () => {
    mistakeModal.classList.remove('active');
  });
}

if (mistakeModal) {
  mistakeModal.addEventListener('click', (e) => {
    if (e.target === mistakeModal) {
      mistakeModal.classList.remove('active');
    }
  });
}

if (copySwishNumberBtn) {
  copySwishNumberBtn.addEventListener('click', async () => {
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;
    await copyTextToClipboard(SWISH_NUMBER);
    if (mistakeCopyStatus) {
      mistakeCopyStatus.textContent = dict.swish_copied;
    }
  });
}

if (copyMistakeEmailBtn) {
  copyMistakeEmailBtn.addEventListener('click', async () => {
    const lang = getCurrentLang();
    const dict = translations[lang] || translations.en;
    await copyTextToClipboard(STORE_EMAIL);
    if (mistakeCopyStatus) {
      mistakeCopyStatus.textContent = dict.mistake_copied;
    }
  });
}

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-id');
    const nameKey = btn.getAttribute('data-name-key');
    const price = Number(btn.getAttribute('data-price')) || 129;

    const existing = cartItems.find(item => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cartItems.push({ id, nameKey, price, qty: 1 });
    }

    renderCart();
    const colModal = document.getElementById('collectionModal');
    if (colModal) colModal.classList.remove('active');
    if (cartModal) cartModal.classList.add('active');
  });
});

const originalSetLanguage = setLanguage;
setLanguage = function (lang) {
  originalSetLanguage(lang);
  renderCart();
};

document.querySelectorAll('.cart-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    renderCart();
    if (cartModal) cartModal.classList.add('active');
  });
});

if (closeCartModal) {
  closeCartModal.addEventListener('click', () => {
    cartModal.classList.remove('active');
  });
}

if (cartModal) {
  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove('active');
    }
  });
}

if (cartBrowseBtn) {
  cartBrowseBtn.addEventListener('click', () => {
    cartModal.classList.remove('active');
    const colModal = document.getElementById('collectionModal');
    if (colModal) {
      colModal.classList.add('active');
    } else {
      window.location.href = '../index.html#collection';
    }
  });
}

renderCart();
