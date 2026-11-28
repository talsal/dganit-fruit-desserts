/*
 * Site data. Edit this file to change the menu or the price – no layout changes needed.
 * Loaded as a classic script (no build step), so everything hangs off window.SITE.
 */
window.SITE = {
  // The single place where the price lives (₪ per dessert).
  // Note: the <meta> descriptions in index.html are static text – update them by hand if this changes.
  price: 40,

  // Google Analytics 4 Measurement ID (starts with "G-"). Empty string = analytics off.
  analyticsId: "G-J453ZT58M3",

  // WhatsApp number, international format without "+" (used by the order form).
  whatsapp: "972528674996",

  // Days of advance notice required (from the flyer: "הזמנה שבוע מראש").
  advanceDays: 7,

  // To add a dessert, copy one block below. `id` = file name of the photo, `image` = path to it.
  // Flavors come from Dganit's flyer. TODO: confirm names/descriptions with her.
  desserts: [
    {
      id: "mango",
      name: "קינוח מנגו",
      description: "קרם קל וקטיפתי עם לב מנגו עסיסי, במעטפת צהובה.",
      image: "images/mango.webp",
      alt: "חתך של קינוח מנגו עם קרם לבן ולב מנגו כתום",
    },
    {
      id: "strawberry",
      name: "קינוח תות",
      description: "קינוח בצורת לב בציפוי ורוד, עם קרם ולב פירות אדומים.",
      image: "images/strawberry.webp",
      alt: "קינוח תות בצורת לב בציפוי ורוד על בסיס זהב",
    },
    {
      id: "raspberry",
      name: "קינוח פטל",
      description: "קינוח פטל בציפוי אדום, עם קרם וממרח פטל חמצמץ.",
      image: "images/raspberry.webp",
      alt: "קינוח פטל בצורת פטל עם ציפוי אדום על בסיס זהב",
    },
    {
      id: "coffee-bean",
      name: "קינוח פול קפה",
      description: "קינוח בצורת פול קפה, מצופה שוקולד חלב, עם קרם קפה עדין ושכבת ביסקוויט.",
      image: "images/coffee-bean.webp",
      alt: "קינוח פול קפה מצופה שוקולד על בסיס זהב",
    },
    {
      id: "banana",
      name: "קינוח בננה",
      description: "מוס בננה עשיר עם ממרח שוקולד אגוזים ופייטה.",
      image: "images/banana.webp",
      alt: "קינוח בננה חצוי, עם מוס בננה ומילוי שוקולד אגוזים",
    },
    {
      id: "blueberry",
      name: "קינוח אוכמניות",
      description: "קרם עדין עם אוכמניות, בציפוי סגול-כחלחל.",
      image: "images/blueberry.webp",
      alt: "קינוחי אוכמניות בציפוי כחול בקופסה ורודה",
    },
    {
      id: "pistachio",
      name: "קינוח פיסטוק",
      description: "מוס פיסטוק עם ממרח דובאי.",
      image: "images/pistachio.webp",
      alt: "קינוחי פיסטוק בציפוי ירוק בקופסה",
    },
  ],

  // Photos shown in the gallery strip. TODO: add / replace with more favourites.
  gallery: [
    { image: "images/gallery/mango-gold-box.webp", alt: "ארבעה קינוחי מנגו צבועים כמו מנגו אמיתי בקופסה מוזהבת" },
    { image: "images/gallery/blueberries-box.webp", alt: "חמישה קינוחי אוכמניות בציפוי כחול בקופסה ורודה" },
    { image: "images/gallery/raspberry-gift-box.webp", alt: "קינוח פטל ורוד בקופסת מתנה שקופה עם סרט ורוד" },
    { image: "images/gallery/strawberry-heart-cut-2.webp", alt: "קינוח תות בצורת לב חצוי, עם קרם לבן ולב ריבת פירות" },
    { image: "images/gallery/banana-cut.webp", alt: "קינוח בננה חצוי לשניים, עם מוס בננה ומילוי שוקולד אגוזים ופייטה" },
    { image: "images/gallery/banana-whole.webp", alt: "קינוח בננה שלם בציפוי צהוב עם כתמים חומים, כמו בננה אמיתית" },
    { image: "images/gallery/green-dessert-box.webp", alt: "קופסה עם שישה קינוחי פיסטוק בציפוי ירוק" },
    { image: "images/gallery/all-flavors-box.webp", alt: "קופסה פתוחה עם כל הטעמים: מנגו, תות, בננה, פטל, פול קפה ופיסטוק" },
    { image: "images/gallery/all-flavors-box-2.webp", alt: "שישה קינוחים שונים בקופסה: מנגו, תות, פול קפה, פטל, בננה ופיסטוק" },
    { image: "images/gallery/all-flavors-closed-box.webp", alt: "קופסה ורודה סגורה עם שישה קינוחים במגוון טעמים" },
    { image: "images/gallery/all-flavors-closed-box-2.webp", alt: "קופסת קינוחים ורודה עם חלון, ובתוכה קינוחים בצורת פירות" },
    { image: "images/gallery/coffee-box.webp", alt: "קופסה ורודה עם שישה קינוחי פול קפה" },
    { image: "images/gallery/strawberry-cut.webp", alt: "חתך של קינוח תות עם שכבות קרם וריבת פירות" },
    { image: "images/gallery/mango-cut.webp", alt: "חתך של קינוח מנגו עם לב מנגו" },
    { image: "images/gallery/coffee-bean-cut.webp", alt: "חתך של קינוח פול קפה עם קרם וביסקוויט" },
    { image: "images/gallery/coffee-cut-2.webp", alt: "קינוח פול קפה פתוח בצלחת ורודה בצורת לב" },
    { image: "images/gallery/coffee-bite.webp", alt: "חתך של קינוח פול קפה עם שכבות קרם וביסקוויט" },
    { image: "images/gallery/coffee-beans-paper.webp", alt: "קינוחי פול קפה מצופים שוקולד על נייר אפייה" },
    { image: "images/gallery/coffee-beans-paper-2.webp", alt: "שישה קינוחי פול קפה על נייר אפייה" },
    { image: "images/gallery/coffee-box-closed.webp", alt: "קופסה ורודה סגורה עם קינוחי פול קפה" },
    { image: "images/gallery/coffee-box-closed-2.webp", alt: "קופסת מתנה ורודה עם שישה קינוחי פול קפה" },
    { image: "images/gallery/coffee-box-flowers-1.webp", alt: "קופסה ורודה מקושטת בפרחים יבשים עם קינוחי פול קפה" },
    { image: "images/gallery/coffee-box-flowers-2.webp", alt: "קופסת קינוחי פול קפה עם זר פרחים יבשים ורוד" },
    { image: "images/gallery/coffee-box-flowers-3.webp", alt: "קופסה ורודה עם פרחים יבשים וקינוחי פול קפה" },
    { image: "images/gallery/coffee-box-flowers-4.webp", alt: "קופסה ורודה מקושטת עם קינוחי פול קפה" },
    { image: "images/gallery/mango-gold-box-2.webp", alt: "קינוחי מנגו צבועים בקופסה מוזהבת" },
    { image: "images/gallery/mango-box.webp", alt: "שישה קינוחי מנגו בקופסה ורודה עם חלון" },
    { image: "images/gallery/mango-coating.webp", alt: "קינוחי מנגו בציפוי כתום ליד קערת ציפוי" },
    { image: "images/gallery/mango-cut-2.webp", alt: "קינוח מנגו חצוי עם קרם לבן ולב מנגו" },
    { image: "images/gallery/blueberry-closeup.webp", alt: "תקריב של קינוחי אוכמניות בציפוי כחול" },
    { image: "images/gallery/blueberries-table.webp", alt: "שישה קינוחי אוכמניות כחולים על השולחן" },
    { image: "images/gallery/blueberry-filling.webp", alt: "מילוי קרם אוכמניות סגול בתבניות" },
    { image: "images/gallery/raspberries.webp", alt: "שישה קינוחי פטל בציפוי ורוד" },
    { image: "images/gallery/raspberry-closeup.webp", alt: "תקריב של קינוח פטל ורוד" },
    { image: "images/gallery/strawberry-heart-cut.webp", alt: "תקריב של קינוח תות חצוי עם לב ריבה" },
    { image: "images/gallery/green-dessert.webp", alt: "שישה קינוחי פיסטוק בציפוי ירוק על נייר אפייה" },
    { image: "images/gallery/green-dessert-2.webp", alt: "קינוחי פיסטוק בציפוי ירוק בהיר" },
    { image: "images/gallery/green-dessert-box-2.webp", alt: "קינוחי פיסטוק עם פסים אדומים בקופסה" },
    { image: "images/gallery/green-dessert-paper.webp", alt: "קינוחי פיסטוק עם פסים אדומים על נייר אפייה" },
    { image: "images/gallery/caramel.webp", alt: "רוטב קרמל נשפך מכף" },
    { image: "images/gallery/banana-cut-closeup.webp", alt: "תקריב של קינוח בננה חצוי עם מילוי שוקולד" },
  ],
};
