# לימוד מודרך – שיטת העבודה

התיקייה `limud/` היא הגרסה החדשה של הלימוד המודרך. כל מאמר הוא קובץ תוכן אחד: `limud/m/<מספר>.js`. הקובץ `read.html` מציג אותו כך: `read.html?m=<מספר>`. העיצוב כולו נמצא ב־`read.html`, ולא נוגעים בו כשמוסיפים מאמר.

המאמר הראשון והדוגמה המחייבת: `m/1424.js` – ד"ה נר חנוכה, ה'תשמ"ו. כל מאמר חדש נבנה באותו מבנה, באותה רמה ובאותו סגנון.

## הסדר
- `catalog.js` – רשימת כל המאמרים. `status: "old"` פירושו שהמאמר עדיין רק בגרסה הישנה. `status: "new"` פירושו שהוא נבנה מחדש.
- בכל ריצה בונים **מאמר אחד**: הראשון ב־`catalog.js` שה־status שלו "old", לפי הסדר.
- `LOG.md` – שורה לכל ריצה: תאריך, מאמר, מה נעשה, ומה חסר או לא ודאי.

## שלבי העבודה למאמר
1. **מציאת המאמר.** הגישה לאתר ישירה, ב־curl: `maamorim.com`, `drive.google.com` ו־`drive.usercontent.google.com` מאושרים. מוצאים את עמוד המאמר `https://maamorim.com/en/j/<id>`. ה־id באתר שונה מה־mid שבקטלוג, כי ה־mid הוא המספר של maamorim.app. לכן מחפשים לפי שם ושנה: ברשימת חנוכה בעמוד הבית, או בדף `https://maamorim.com/en/all`. מורידים את ה־HTML של העמוד ב־curl, ומוציאים ממנו בדיוק כפי שהם, בלי לשנות מילה:
   - "Topics discussed" (ר' לוי ג'ייקובסון) → `site.topics`
   - "Summary of the maamar" (ר' שניאור זלמן פרקש) → `site.summary`
   - "Sayings · expressions" (ר' לוי ג'ייקובסון) → `site.sayings`
   - "Background" (ר' שניאור זלמן פרקש) → `site.background`
   - הקטגוריה (למשל Good for beginners) בעברית → `site.category`
   - קישורים: ההתוועדות (mafteiach.app), שיעורים וה־PDF → `site.links`

   כמו כן: התאריך, אם המאמר מוגה, ואיפה נדפס.
2. **הנוסח.** מורידים את ה־PDF ב־curl: `curl -sL "https://drive.google.com/uc?export=download&id=<fileId>"`. אם מקבלים דף אזהרה במקום PDF, מנסים `https://drive.usercontent.google.com/download?id=<fileId>&export=download&confirm=t`. מציירים את העמודים ב־`pdftoppm -r 220` ומתמללים **מהתמונות**, כי טקסט ה־PDF שבור. מתמללים מילה במילה, כולל מספרי ההערות (`^5` או `*^5`), וכותבים גם את ההערות.
3. **הבנה – לפני כתיבה.** קוראים את כל המאמר וכותבים לעצמך מפה: הקושיא, כל שלב, איך השלבים מתחברים לתירוץ, והסיום. בודקים אותה מול נושאי המאמר והתקציר שבעמוד באתר. רק אחרי זה כותבים ביאורים.
4. **מקורות מלאים.** את הטקסטים לוקחים ממאגר ספריא בגיטהאב: `Sefaria/Sefaria-Export-Archive`, commit `0494cd32f`. משכפלים עם `--filter=blob:none --no-checkout` ומוציאים קבצים בודדים עם `git show 0494cd32f:<path>`. דוגמאות לנתיבים:
   - תנ"ך: `json/Tanakh/Writings/Proverbs/Hebrew/Tanach with Nikkud.json`
   - רש"י: `json/Tanakh/Rishonim on Tanakh/Rashi/Torah/Rashi on Genesis/Hebrew/merged.json`
   - גמרא: `json/Talmud/Bavli/Seder Moed/Shabbat/Hebrew/William Davidson Edition - Vocalized Aramaic.json`
   - רש"י על הגמרא: `json/Talmud/Bavli/Rishonim on Talmud/Rashi/Seder Moed/Rashi on Shabbat/Hebrew/merged.json`
   - תניא: `json/Chasidut/Chabad/Tanya/Hebrew/merged.json`
   - בגמרא, הדף ממופה לאינדקס `(דף-1)*2 + (0 לעמוד א, 1 לעמוד ב)`.

   את רשימת הקבצים מוציאים עם `git ls-tree -r --name-only 0494cd32f`. כל ציטוט מועתק מהקובץ כמו שהוא. **אין ציטוט מהזיכרון.** ספר שאין ממנו טקסט במאגר (לקוטי תורה, תורה אור, ספרי מאמרים, זוהר) מקבל כרטיס ספר בלי ציטוט.
5. **כתיבת הלימוד המודרך.** לפי המבנה של `m/1424.js`:
   - שלבים (`steps`) לפי מהלך המאמר. בכל שלב: `ch`, `title`, `q` (השאלה המובילה), `scene` (אחד מ: `door, right, rov, descent, fire, scroll, menorah, vessel, temple`), שורות (`lines`) ו־`end` (סיכום השלב, ואם יש ניגוד – `pair`).
   - שורה: `t` = לשון המאמר המדויקת, משפט או חלק ממשפט. `hl` = הביטוי המדויק מתוך `t` שהביאור מתייחס אליו. `g` = פריטי הלימוד.
   - סוגי פריטים: `src` (מקור מלא, ולפסוק גם `rashi`), `q` (שאלה קצרה), `book` (כרטיס ספר: name, by, when, what), `learn` (הסבר, עם `lead` כמו "מה לומדים מזה" או "בפשטות"), `concept` (תיבת מושג), `table`.
   - הסבר לכל שורה שצריכה הסבר: מה היא אומרת, למה היא באה כאן, ואיך היא ממשיכה את מה שלפניה. מושג חסידי מקבל תיבת מושג בפעם הראשונה שהוא מופיע.
   - בסוף הקובץ: `site` (מהאתר, ראו שלב 1), `summary.flow` (מהלך המאמר בצעדים), `summary.practice` (הוראה למעשה), `background`, `footnotes`, `info`, `dateLine`, `credits` ו־`source`.
6. **בדיקה – חובה.**
   - שרשור כל ה־`t` של כל השורות זהה מילה במילה לתמלול. שומרים את התמלול ב־`limud/src/<id>.txt` ומריצים `node limud/tools/check.js limud/m/<id>.js limud/src/<id>.txt`.
   - כל `hl` נמצא בתוך ה־`t` שלו.
   - כל ציטוט מקור מועתק מקובץ ספריא.
   - כל פרט בכרטיס ספר ודאי. פרט לא ודאי משמיטים.
   - שום ביאור לא אומר משהו שאין במאמר או במקור. פרט שלא בטוחים בו משמיטים.
   - מציירים את `read.html?m=<id>` בדפדפן (playwright) ברוחב 1280 וב־390, ובודקים שאין שגיאות.
7. **עדכון ופרסום.** מעדכנים את ה־entry ב־`catalog.js`: `status:"new"`, `file:"<id>"`, `wid:<id>`. מוסיפים שורה ל־`LOG.md`. עושים commit עם הודעה ברורה ו־push ל־main.

## כללים
- הכול בעברית טבעית ופשוטה.
- **לצטט רק מהנוסח ומהמקורות עצמם, בלי להמציא שום דבר.** פרט שלא בטוחים בו עדיף להשמיט.
- אם המאמר לא נמצא באתר, או שאין לו PDF: כותבים זאת ב־LOG, מסמנים ב־catalog `"skip": "<סיבה>"`, ועוברים למאמר הבא באותה ריצה.
- לא נוגעים בקבצים שמחוץ ל־`limud/`, חוץ מהכפתור "לימוד מודרך – גרסה חדשה" שכבר נמצא ב־`index.html` שבשורש.
