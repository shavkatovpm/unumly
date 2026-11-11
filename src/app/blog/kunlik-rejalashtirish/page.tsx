import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_PATHS, blogAlternates, getBlogPost } from "@/lib/blog-posts";
import {
  BlogArticle,
  Section,
  Steps,
  howToSchema,
  type QA,
  type Step,
} from "@/components/blog/article";

const paths = BLOG_PATHS["kunlik-rejalashtirish"];
const post = getBlogPost("kunlik-rejalashtirish")!;
const UPDATED = "2026-07-31";

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  keywords: [
    "kunlik rejalashtirish",
    "kunlik reja",
    "kunni rejalashtirish",
    "kun tartibi",
    "vazifalar ro'yxati",
    "samarali kun",
  ],
  alternates: blogAlternates(paths, "uz"),
  openGraph: {
    type: "article",
    locale: "uz_UZ",
    title: post.title,
    description: post.description,
    url: `https://unumly.uz${paths.uz}`,
    publishedTime: post.publishedAt,
    modifiedTime: UPDATED,
  },
};

const STEPS: Step[] = [
  {
    name: "Maqsadni aniqlang",
    text: "Ertangi kunda erishmoqchi bo'lgan eng muhim uchta natijani yozing. Kuningiz qanday o'tganini shular bilan o'lchaysiz. Qolgan vazifalar shu uchtasi atrofida tuziladi.",
  },
  {
    name: "Vazifalarni chiqaring",
    text: "Bugun bo'limini oching va xayolingizdagi hamma ishni ro'yxatga yozing, hatto mayda tuyulganlarini ham. Tartib hozircha muhim emas, asosiysi hech narsa boshingizda qolib ketmasin.",
  },
  {
    name: "Muhimlik darajasini belgilang",
    text: "Har bir vazifaning muhimligini belgilang. Bir kunda «yuqori muhimlikdagi» vazifa ikki-uchtadan oshmasin, aks holda birortasini ham bajara olmaysiz.",
  },
  {
    name: "Vaqt belgilang",
    text: "Asosiy vazifalarga taxminiy vaqt bering yoki Kalendar ko'rinishida drag-and-drop bilan kun bo'ylab joylashtiring. Odamlar odatda vazifaga ketadigan vaqtni 30–50% kam hisoblashadi, buni yodda tuting.",
  },
  {
    name: "Kun nihoyasida sharhlang",
    text: "Kun yakunida bajarilganlarni belgilang, bajarilmaganlarni ertangi kunga ko'chiring. Shu odat keyingi kunlarni yaxshiroq rejalashga yordam beradi.",
  },
];

const FAQ: QA[] = [
  {
    q: "Kunlik reja tuzishga qancha vaqt sarflash kerak?",
    a: "10–20 daqiqa yetadi. Kechqurun 10–15 daqiqada ertangi ro'yxatni tuzasiz, ertalab esa 5 daqiqada uni bir ko'zdan kechirasiz. Bundan ko'p vaqt ketsa, reja tuzishning o'zi ishga aylanib qoladi.",
  },
  {
    q: "Reja ertalab tuzilsinmi yoki kechqurun?",
    a: "Kechqurun afzalroq. Uxlayotganingizda miya vazifalarni o'zicha hazm qiladi va ertalab darrov ishga kirishasiz. Ertalab tuzish ham yomon emas, lekin «nimadan boshlasam» degan savol paydo bo'ladi.",
  },
  {
    q: "Bir kunda nechta vazifa qo'shish maqbul?",
    a: "Odatda 5–7 ta. Ortig'i kun oxirida ertaga ko'chadi va «ulgurmadim» degan hisni qoldiradi. Ulardan 2–3 tasi yuqori muhimlikda bo'lsin, qolgani ikkinchi darajali.",
  },
  {
    q: "Reja bajarilmasa nima qilish kerak?",
    a: "Ko'chirish xato emas, bu oddiy hol. Bajarilmagan vazifani ertaga ko'chiring va sababini bitta jumlada yozing: vaqt yetmadimi, kuch yetmadimi yoki vazifa noaniq edimi? Aynan shu yozuvlardan ko'p narsa o'rganasiz.",
  },
  {
    q: "Qog'oz kundalik yaxshimi yoki ilova?",
    a: "Har biri o'z o'rnida. Qog'ozga yozish sekinroq, shuning uchun o'ylab olishga yordam beradi. Ilova esa eslatish, sinxronlash va ko'chirishni o'zi bajaradi. Boshlovchiga ilova osonroq, chunki u o'zi eslatib turadi.",
  },
  {
    q: "Kun yig'ilishlarga to'la bo'lsa qanday rejalashtirish kerak?",
    a: "Avval yig'ilishlarni o'zgarmas nuqtalar sifatida joylashtiring, oralig'iga muhim ish uchun bir-ikkita blok qo'ying. Mayda ishlarni kun bo'yi sochib yubormang, ularni bitta yarim soatlik blokka jamlang.",
  },
];

const A = "text-foreground underline-offset-4 hover:underline";

export default function Page() {
  return (
    <BlogArticle
      lang="uz"
      post={post}
      paths={paths}
      updated={UPDATED}
      h1="Kunlik rejalashtirish: 5 qadamda samarali kun"
      answer={
        <>
          <strong className="text-foreground">Qisqa javob:</strong> Kunlik
          rejalashtirish bu bugungi yoki ertangi kunni aniq vazifalarga
          bo&apos;lib chiqish. Samarali reja 10–20 daqiqada tuziladi (kechqurun
          yoki ertalab) va beshta qadamdan iborat: maqsadni aniqlash, vazifalarni
          chiqarish, muhimlikni belgilash, vaqt belgilash, kun yakunida
          sharhlash. Bir kunga 5–7 tadan ortiq vazifa qo&apos;ymang.
        </>
      }
      faq={FAQ}
      schema={[
        howToSchema(
          "uz",
          "Kunlik rejani qanday tuzish kerak",
          post.description,
          STEPS,
          "PT15M",
        ),
      ]}
      cta={{
        eyebrow: "Boshlash",
        title: "Birinchi rejangizni hozir tuzing",
        text: "Bugungi 3 ta katta vazifani yozing va muhimligini belgilang. Telegram botda ham, saytda ham bir necha soniyada ochiladi.",
        botLabel: "Telegram botda boshlash",
        siteLabel: "Saytda ochish",
        siteHref: "/bugun",
      }}
    >
      <p>
        Ko&apos;pchilik kunni <em>&quot;nima qilsam ekan&quot;</em> savoli bilan
        boshlaydi va kechqurun <em>&quot;nimaga ulgurmadim&quot;</em> savoli
        bilan tugatadi. Yaxshi tuzilgan kun rejasi ikkala savolga ham javob
        beradi.
      </p>

      <Section title="Kunlik rejalashtirish nima?">
        <p className="text-muted">
          Kunlik rejalashtirish bu kunning vazifa va vaqtini oldindan
          belgilab olish. Maqsadi oddiy: e&apos;tiborni muhim ishlarga
          qaratish, mayda narsalarga vaqt yo&apos;qotmaslik va kun
          oxirida natijani aniq ko&apos;rish. Vazifalarni aniq vaqtga bog&apos;lash
          uchun{" "}
          <Link href="/blog/time-blocking" className={A}>
            time blocking
          </Link>{" "}
          ishlatiladi; bitta vazifaga fokuslanish uchun esa{" "}
          <Link href="/blog/pomodoro-texnikasi" className={A}>
            Pomodoro
          </Link>{" "}
          texnikasidan foydalaniladi.
        </p>
      </Section>

      <Section title="5 qadamda samarali kun">
        <Steps steps={STEPS} />
      </Section>

      <Section title="Eng keng tarqalgan xato">
        <p className="text-muted">
          Bir kunga 15–20 ta vazifa yozib qo&apos;yish. Haqiqiy bajariladigan
          vazifalar soni odatda 5–7 ta atrofida. Qolganlari kun oxirida
          ko&apos;chiriladi va asta-sekin &quot;ulgurmadim&quot;
          degan tuyg&apos;u paydo bo&apos;ladi. Vazifalar sonini cheklash rejaning eng
          muhim qoidasi.
        </p>
      </Section>

      <Section title="Qachon rejalashtirish kerak?">
        <p className="text-muted">
          Eng yaxshi vaqt oldingi kun kechqurun (10–15 daqiqa) yoki o&apos;sha kuni
          ertalab (15–20 daqiqa). Kechqurun rejalashtirsangiz, uyqu davomida miya
          vazifalarni &quot;pishirib&quot; qo&apos;yadi va ertalab darrov ishga
          kirishasiz.
        </p>
      </Section>

      <Section title="Unumly'da qanday ko'rinadi">
        <p className="text-muted">
          Unumly&apos;ning{" "}
          <Link href="/bugun" className={A}>
            Bugun
          </Link>{" "}
          bo&apos;limida vazifa qo&apos;shganda muhimlik darajasi va vaqt birga
          so&apos;raladi. Belgilangan vaqtda Telegram bot eslatma yuboradi,
          &quot;Bajardim&quot; tugmasi orqali vazifani to&apos;g&apos;ridan-to&apos;g&apos;ri
          bot ichida yopib qo&apos;ysangiz bo&apos;ladi. Shunda 5-qadam (kun
          nihoyasida sharhlash) o&apos;z-o&apos;zidan kun davomida bajarilib boradi.
        </p>
        <p className="mt-3 text-muted">
          Reja muntazam buzilaversa, ikki narsani ko&apos;rib chiqing: umumiy
          tizim uchun{" "}
          <Link href="/blog/vaqtni-boshqarish" className={A}>
            vaqtni boshqarish qo&apos;llanmasi
          </Link>{" "}
          va rejani buzadigan sabablarni oldindan topish uchun{" "}
          <Link href="/blog/teskari-fikrlash" className={A}>
            teskari fikrlash
          </Link>
          .
        </p>
      </Section>
    </BlogArticle>
  );
}
