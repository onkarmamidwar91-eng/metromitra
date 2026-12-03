/**
 * Pre-written offline-friendly fallback narrations per station and language.
 * Used when GEMINI_API_KEY is not configured or Gemini takes longer than 8 seconds.
 */

const STATION_FALLBACKS = {
  1: {
    en: "Welcome aboard at Civil Court! This grand interchange sits near the historic District Court and the Mula-Mutha riverfront. Step outside for a quick walk toward Kasba Peth's old lanes, or grab a hot plate of misal pav and filter coffee at a nearby Irani-style cafe.",
    hi: "सिविल कोर्ट स्टेशन पर स्वागत है! यह बड़ा इंटरचेंज ऐतिहासिक जिला न्यायालय और मूला-मुठा नदी के पास है। बाहर निकलकर कसबा पेठ की पुरानी गलियों में टहलें या पास के कैफे में गरमा-गरम मिसल पाव का आनंद लें।",
    mr: "सिव्हिल कोर्ट स्थानकावर स्वागत आहे! हे प्रमुख इंटरचेंज ऐतिहासिक जिल्हा न्यायालय आणि मुळा-मुठा नदीकाठाजवळ आहे. बाहेर पडून कसबा पेठेतील जुन्या गल्ल्यांत फेरफटका मारा किंवा जवळच्या कॅफेमध्ये गरमागरम मिसळ पावाचा आस्वाद घ्या."
  },
  2: {
    en: "Approaching Shivaji Nagar, Pune's bustling transport heart! Named after Chhatrapati Shivaji Maharaj, this neighborhood blends busy markets with leafy avenues near Jangli Maharaj Road. Within a short walk, you can enjoy classic Pune vada pav or a chilled glass of mastani.",
    hi: "शिवाजी नगर आ रहा है, जो पुणे का व्यस्त केंद्र है! छत्रपति शिवाजी महाराज के नाम पर बसे इस इलाके में जेएम रोड के पास रौनक भरे बाज़ार हैं। पास ही टहलते हुए पुणे का मशहूर वड़ा पाव या ठंडी मस्तानी जरूर आज़माएं।",
    mr: "शिवाजीनगर येत आहे, पुण्यातील गजबजलेले मध्यवर्ती ठिकाण! छत्रपती शिवाजी महाराजांच्या नावाने ओळखल्या जाणाऱ्या या भागात जेएम रोडजवळ मोठी बाजारपेठ आहे. जवळच चालत जाऊन पुण्याचा प्रसिद्ध वडापाव किंवा थंडगार मस्तानीचा आनंद घ्या."
  },
  3: {
    en: "Next stop is Agriculture College, home to one of India's oldest agricultural campuses with iconic stone heritage architecture. Locals love the peaceful green stretch along Ganeshkhind Road. Step out for a short walk under old banyan trees and a fresh sugarcane juice nearby.",
    hi: "अगला स्टेशन एग्रीकल्चर कॉलेज है, जो अपनी पुरानी पत्थर की विरासत इमारतों और हरे-भरे परिसर के लिए जाना जाता है। गणेशखिंड रोड की छायादार सड़क पर टहलें और पास के स्टॉल पर ताज़ा गन्ने का रस पिएं।",
    mr: "पुढील स्थानक अ‍ॅग्रिकल्चर कॉलेज आहे, जे ऐतिहासिक दगडी वास्तू आणि हिरव्यागार कॅम्पससाठी प्रसिद्ध आहे. गणेशखिंड रोडवरील झाडांच्या सावलीत फेरफटका मारा आणि जवळच ताज्या उसाच्या रसाचा आस्वाद घ्या."
  },
  5: {
    en: "We're nearing Savitribai Phule Pune University, often called the Oxford of the East! Its lush green campus surrounds a grand heritage main building. Take a short walk near University Chowk, where students gather over hot cutting chai and bun maska.",
    hi: "सावित्रीबाई फुले पुणे विश्वविद्यालय आ रहा है, जिसे 'पूर्व का ऑक्सफोर्ड' कहा जाता है! इसका हरा-भरा परिसर और ऐतिहासिक मुख्य भवन देखने लायक है। यूनिवर्सिटी चौक के पास कटिंग चाय और बन मस्का का स्वाद लें।",
    mr: "सावित्रीबाई फुले पुणे विद्यापीठ जवळ येत आहे, ज्याला 'पूर्वेकडील ऑक्सफर्ड' म्हणतात! येथील हिरवागार परिसर आणि ऐतिहासिक मुख्य इमारत पाहण्यासारखी आहे. विद्यापीठ चौकाजवळ कटिंग चहा आणि बन मस्का नक्की घ्या."
  },
  7: {
    en: "Arriving at Aundh, a leafy, welcoming neighborhood known for tree-lined streets and vibrant cafes. Locals love evening strolls along ITI Road, where you'll find cozy bakeries, bookshops, and popular South Indian breakfast spots within a 10-minute walk.",
    hi: "औंध आ रहा है, जो अपने शांत, हरे-भरे रास्तों और कैफे संस्कृति के लिए मशहूर है। आईटीआई रोड पर शाम की सैर करें, जहाँ दस मिनट की पैदल दूरी में शानदार बेकरी और दक्षिण भारतीय नाश्ता मिलता है।",
    mr: "औंध येत आहे, जे हिरव्यागार रस्त्यांसाठी आणि कॅफे संस्कृतीसाठी प्रसिद्ध आहे. आयटीआय रोडवर संध्याकाळी फेरफटका मारा; दहा मिनिटांच्या अंतरावर छान बेकरी आणि दक्षिण भारतीय नाश्त्याची ठिकाणे आहेत."
  },
  11: {
    en: "Welcome to Balewadi High Street, a lively modern hub of Pune! Known for its open-air dining plazas and weekend energy, it sits just minutes from the Mula river belt. Step off for a relaxed walk and sample local Maharashtrian snacks or artisanal coffee.",
    hi: "बालेवाड़ी हाई स्ट्रीट में स्वागत है, जो पुणे का एक जीवंत आधुनिक केंद्र है! यहाँ के खुले कैफे और वीकेंड की रौनक खास है। पास ही टहलते हुए स्थानीय मराठी स्नैक्स या बढ़िया कॉफी का आनंद लें।",
    mr: "बालेवाडी हाय स्ट्रीटवर स्वागत आहे, पुण्यातील एक उत्साही आधुनिक केंद्र! येथील मोकळे कॅफे आणि वीकेंडची लगबग खास असते. जवळच फेरफटका मारून स्थानिक मराठी पदार्थ किंवा कॉफीचा आनंद घ्या."
  },
  12: {
    en: "Approaching R K Laxman Museum station in Balewadi, celebrating the legendary cartoonist who created the beloved Common Man. Locals cherish this cultural tribute to wit and everyday Indian life. Take a short walk nearby and pause for warm bhajiyas and tea.",
    hi: "आर के लक्ष्मण म्यूज़ियम स्टेशन आ रहा है, जो मशहूर कार्टूनिस्ट आर. के. लक्ष्मण और उनके 'कॉमन मैन' को समर्पित है। पास ही टहलें और गरमा-गरम भजिया व चाय का लुत्फ उठाएं।",
    mr: "आर. के. लक्ष्मण म्युझियम स्थानक येत आहे, जे थोर व्यंगचित्रकार आर. के. लक्ष्मण आणि त्यांच्या 'कॉमन मॅन'ला समर्पित आहे. जवळच फेरफटका मारून गरमागरम भजी आणि चहाचा आस्वाद घ्या."
  },
  14: {
    en: "Next is Shree Shiv Chhatrapati Sports Complex at Balewadi, which has hosted national and international games! Athletes and morning walkers fill this energetic neighborhood. Grab a quick healthy bowl or fresh fruit juice at a local stall just outside.",
    hi: "अगला स्टेशन श्री शिव छत्रपति स्पोर्ट्स कॉम्प्लेक्स है, जहाँ राष्ट्रीय और अंतरराष्ट्रीय खेल आयोजन होते रहे हैं! यहाँ सुबह की सैर करने वालों की चहलपहल रहती है। बाहर पास ही ताज़ा जूस का आनंद लें।",
    mr: "पुढील स्थानक श्री शिवछत्रपती स्पोर्ट्स कॉम्प्लेक्स आहे, जिथे राष्ट्रीय आणि आंतरराष्ट्रीय स्पर्धा पार पडल्या आहेत! येथील ऊर्जावान वातावरणात जवळच ताज्या फळांचा रस किंवा हलका नाश्ता मिळतो."
  },
  16: {
    en: "Welcome to Hinjewadi Phase I, the gateway to Pune's bustling Rajiv Gandhi Infotech Park! Once quiet farmland near the Sahyadri foothills, it now powers India's tech scene. Step out for a quick walk and grab hot poha or filter coffee from a bustling morning stall.",
    hi: "हिंजेवाड़ी फेज़ 1 में स्वागत है, जो राजीव गांधी इन्फोटेक पार्क का प्रवेश द्वार है! सह्याद्री की तलहटी के पास बसा यह इलाका अब टेक हब है। बाहर पास ही गरम पोहा और चाय का स्वाद लें।",
    mr: "हिंजवडी फेज १ मध्ये स्वागत आहे, राजीव गांधी इन्फोटेक पार्कचे प्रवेशद्वार! सह्याद्रीच्या पायथ्याशी असलेला हा भाग आता टेक हब बनला आहे. बाहेर जवळच गरमागरम पोहे आणि चहाचा आस्वाद घ्या."
  },
  23: {
    en: "We've reached Megapolis Circle in Maan, Hinjewadi Phase III — the scenic western end of the line! Surrounded by green hills in the monsoon, locals love peaceful evening walks here. Stop by a nearby corner cafe for hot chai and kanda bhaji before heading back.",
    hi: "हम मान, हिंजेवाड़ी फेज़ 3 के मेगापोलिस सर्कल पहुँच गए हैं! मानसून में हरी पहाड़ियों से घिरा यह इलाका शाम की सैर के लिए बेहद सुहावना है। पास के कैफे में गरम चाय और कांदा भजिया जरूर लें।",
    mr: "आपण मान, हिंजवडी फेज ३ मधील मेगापोलिस सर्कल येथे पोहोचलो आहोत! पावसाळ्यात हिरव्यागार टेकड्यांनी वेढलेला हा परिसर संध्याकाळच्या फिरण्यासाठी सुंदर आहे. जवळच्या कॅफेमध्ये चहा आणि कांदा भजीचा आस्वाद घ्या."
  }
};

function getFallbackNarration(station, lang) {
  const stationSpecific = STATION_FALLBACKS[station.order];
  if (stationSpecific && stationSpecific[lang]) {
    return stationSpecific[lang];
  }

  const name = station.name;
  if (lang === 'hi') {
    return `हम ${name} स्टेशन के पास हैं। पुणे मेट्रो की इस लाइन पर यह इलाका स्थानीय बाजारों, रोज़मर्रा की रौनक और आसान आवाजाही के लिए जाना जाता है। स्टेशन से बाहर निकलकर दस मिनट की पैदल दूरी पर आपको स्थानीय चाय, वड़ा पाव या नाश्ते की बढ़िया जगह मिल जाएगी।`;
  }
  if (lang === 'mr') {
    return `आपण ${name} स्थानकाजवळ आहोत. पुणे मेट्रोच्या या मार्गावरील हा परिसर स्थानिक बाजारपेठ आणि दैनंदिन गजबजाटासाठी ओळखला जातो. स्थानकाबाहेर दहा मिनिटांच्या चालण्याच्या अंतरावर तुम्हाला गरमागरम चहा, वडापाव किंवा स्थानिक नाश्त्याची छान ठिकाणे नक्की मिळतील.`;
  }
  return `We're passing ${name} along Pune Metro Line 3. Locals know this stretch for its lively neighborhood streets and easy access to everyday Pune life. Step outside for a 10-minute stroll and you'll find friendly corner stalls serving hot chai, vada pav, or fresh snacks.`;
}

function getAskFallback(lang) {
  if (lang === 'hi') {
    return 'अभी नेटवर्क धीमा है, लेकिन आप पुणे मेट्रो के इस सुंदर सफर का आनंद लें! अगले स्टेशन पर फिर से पूछें।';
  }
  if (lang === 'mr') {
    return 'सध्या नेटवर्क थोडे धीमे आहे, पण पुणे मेट्रोच्या या प्रवासाचा आनंद घ्या! पुढील स्थानकावर पुन्हा विचारा.';
  }
  return "Connection is a bit slow underground right now—enjoy the ride along Pune Metro, and feel free to ask again at the next station!";
}

module.exports = {
  getFallbackNarration,
  getAskFallback
};
