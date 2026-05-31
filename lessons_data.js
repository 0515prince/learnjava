const learningData = {
  java: [
    {
      id: "java-intro",
      title: "1. Java Kya Hai? (What is Java?)",
      subtitle: "Programming Ki Shuruat (Beginner's Step)",
      analogy: {
        title: "Duniya Ka Sabse Aasan Udaharan: Recipe Book",
        hindi: "सोचिए आपको 'चाय' बनानी है पर आपको उसका तरीका नहीं पता। आप एक रेसिपी बुक (Recipe book) खोलते हैं जिसमें चरण-दर-चरण (step-by-step) निर्देश लिखे होते हैं। कंप्यूटर भी एक बिना दिमाग की मशीन है! उसे चलाने के लिए जो रेसिपी बुक हम लिखते हैं, उसे 'कोड' (Code) कहते हैं, और जिस भाषा में लिखते हैं, उनमें से एक सबसे बेहतरीन भाषा है **Java**!",
        english: "Think of computer coding like a recipe book. To make tea, you need step-by-step instructions. Similarly, to make a computer do something, we write instructions. This set of instructions is called 'Code', and one of the most powerful languages to write this code is **Java**!"
      },
      content: `
        <h3>जावा के 3 जादुई शब्द (JDK vs JRE vs JVM):</h3>
        <p>आपने अक्सर कंप्यूटर में इन तीन शब्दों को सुना होगा। आइए इन्हें किचन के उदाहरण से समझते हैं:</p>
        
        <div class="analogy-box">
          <div class="analogy-item">
            <strong>1. JDK (Java Development Kit) = पूरा किचन सेट (The Kitchen Set):</strong>
            <p>इसमें गैस, बर्तन, चाकू सब होते हैं। डेवलपर को कोड *लिखने* और *पकाने* (compile करने) के लिए इसकी ज़रूरत होती है।</p>
          </div>
          <div class="analogy-item">
            <strong>2. JRE (Java Runtime Environment) = डाइनिंग एरिया (The Dining Area):</strong>
            <p>यहाँ टेबल, चेयर और वेटर्स हैं। बने हुए कोड को *चलाने* (execute करने) के लिए इसकी ज़रूरत होती है। यहाँ नया कोड नहीं बनाया जा सकता, सिर्फ चलाया जा सकता है।</p>
          </div>
          <div class="analogy-item">
            <strong>3. JVM (Java Virtual Machine) = खाना पचाने वाली मशीन (The Chef / Eating Machine):</strong>
            <p>जो असल में खाने को चबाता है और पचाता है! JVM आपके लिखे हुए कोड को मशीन लैंग्वेज (0s और 1s) में बदलकर सच में कंप्यूटर पर रन करता है।</p>
          </div>
        </div>

        <p class="pro-tip">💡 <strong>इंटरव्यू के लिए टिप:</strong> JVM सिस्टम-निर्भर (system-dependent) होता है (हर OS के लिए अलग होता है) लेकिन Java प्रोग्राम्स <em>प्लेटफ़ॉर्म-स्वतंत्र (Platform-Independent)</em> होते हैं ("Write Once, Run Anywhere" - WORA)।</p>
      `,
      quiz: {
        question: "अगर आपको सिर्फ बनी हुई Java फाइल्स (compiled program) को कंप्यूटर पर रन करना है, तो आपको क्या इंस्टॉल करना चाहिए?",
        options: [
          "A. सिर्फ JVM (Java Virtual Machine) बिना एनवायरनमेंट के",
          "B. JRE (Java Runtime Environment) - क्योंकि यह प्रोग्राम्स को चलाने का एनवायरनमेंट देता है",
          "C. JDK (Java Development Kit) - क्योंकि बिना इसके कोड रन ही नहीं हो सकता",
          "D. नोटपैड ++ (Notepad++)"
        ],
        answer: 1,
        explanation: "बिल्कुल सही! JRE का काम बने हुए प्रोग्राम्स को रन करना है। JDK सिर्फ तब चाहिए जब आपको खुद कोड लिखना और कंपाइल करना हो।"
      },
      challenge: null
    },
    {
      id: "java-variables",
      title: "2. Variables & Data Types",
      subtitle: "Kitchen Ke Dibbe (Containers of Memory)",
      analogy: {
        title: "Kitchen Containers",
        hindi: "आपके किचन में अलग-अलग डिब्बे होते हैं। नमक के लिए छोटा डिब्बा, आटे के लिए बड़ा डिब्बा, और तेल के लिए अलग बोतल। आप नमक के डिब्बे में 10 लीटर तेल नहीं भर सकते! Java में भी मेमोरी को स्टोर करने के लिए अलग-अलग टाइप के डिब्बे होते हैं जिन्हें हम **Variables** कहते हैं और उनके आकार/प्रकार को **Data Types** कहते हैं।",
        english: "Just like a kitchen has different boxes for salt, flour, and oil, Java has different containers to store data. These containers are called **Variables**, and their specific categories are called **Data Types**."
      },
      content: `
        <h3>डिब्बों के प्रकार (Java Data Types):</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>Data Type</th>
              <th>क्या स्टोर करता है?</th>
              <th>सामान्य उदाहरण</th>
              <th>Java कोड उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>int</code></td>
              <td>Whole Numbers (बिना दशमलव वाले नंबर)</td>
              <td>अंडों की कुल संख्या (12, 5, 100)</td>
              <td><code>int eggCount = 12;</code></td>
            </tr>
            <tr>
              <td><code>double</code></td>
              <td>Decimal Numbers (दशमलव वाले)</td>
              <td>चाय की कीमत (45.50) या दूध (1.5 लीटर)</td>
              <td><code>double price = 45.50;</code></td>
            </tr>
            <tr>
              <td><code>char</code></td>
              <td>Single character (एक अक्षर - सिंगल कोट '' में)</td>
              <td>परीक्षा का ग्रेड (A, B, C)</td>
              <td><code>char grade = 'A';</code></td>
            </tr>
            <tr>
              <td><code>boolean</code></td>
              <td>सिर्फ दो स्थितियां: हाँ/ना (True/False)</td>
              <td>बिजली का स्विच (चालू = true, बंद = false)</td>
              <td><code>boolean isLightOn = true;</code></td>
            </tr>
            <tr>
              <td><code>String</code></td>
              <td>बड़ा टेक्स्ट (डबल कोट्स "" में)</td>
              <td>आपका नाम (\"राहुल कुमार\")</td>
              <td><code>String name = "Rahul";</code></td>
            </tr>
          </tbody>
        </table>
      `,
      quiz: {
        question: "अगर आपको किसी मोबाइल फोन की कीमत (जैसे: 15000.99) स्टोर करनी है, तो कौन सा डेटा टाइप सबसे सही रहेगा?",
        options: [
          "A. int",
          "B. String",
          "C. double",
          "D. boolean"
        ],
        answer: 2,
        explanation: "बिल्कुल सही! दशमलव वाले नंबर्स (decimal values) के लिए हम 'double' (या float) का इस्तेमाल करते हैं।"
      },
      challenge: {
        instruction: "नीचे दिए गए प्रोग्राम में मोबाइल फोन की कीमत स्टोर करने के लिए वेरिएबल टाइप को ठीक कीजिए। खाली स्थान में सही कीवर्ड लिखिए (int/double/String/boolean)।",
        startCode: `public class Main {
    public static void main(String[] args) {
        // यहाँ सही डेटा टाइप लिखें फोन की कीमत के लिए
        _______ phonePrice = 19999.95;
        String brandName = "Redmi";
        
        System.out.println("Brand: " + brandName);
        System.out.println("Price: " + phonePrice);
    }
}`,
        solutionRegex: /double\s+phonePrice/,
        hint: "चूंकि कीमत पॉइंट्स में है (19999.95), हमें 'double' कीवर्ड का उपयोग करना चाहिए!"
      }
    },
    {
      id: "java-conditionals",
      title: "3. Conditionals (if-else)",
      subtitle: "Faisle Lena (Decision Making in Code)",
      analogy: {
        title: "Agar Baarish Hui toh...",
        hindi: "आप सुबह उठते हैं और सोचते हैं: 'अगर (if) बारिश हो रही है, तो मैं छाता (umbrella) लेकर जाऊंगा। वरना (else), मैं बिना छाते के जाऊंगा।' कंप्यूटर को भी परिस्थितियों के हिसाब से फैसले लेने होते हैं। इसी फैसले लेने की प्रक्रिया के लिए हम 'if-else' का उपयोग करते हैं।",
        english: "Decisions, decisions! 'IF it rains, take an umbrella. ELSE, go freely.' To make a computer make decisions based on conditions, we use 'if' and 'else' statements."
      },
      content: `
        <h3>जावा कंडीशनल सिंटैक्स (Syntax):</h3>
        <p>आइए देखते हैं इसका जावा कोड कैसा दिखता है:</p>
        <pre><code class="language-java">int marks = 45;

if (marks >= 33) {
    System.out.println("पास हो गए! 🎉");
} else {
    System.out.println("फेल हो गए। और मेहनत की ज़रूरत है! 📚");
}</code></pre>

        <h3>तुलना करने वाले चिन्ह (Relational Operators):</h3>
        <ul>
          <li><code>&gt;</code> (बड़ा है) और <code>&lt;</code> (छोटा है)</li>
          <li><code>&gt;=</code> (बड़ा या बराबर है)</li>
          <li><code>==</code> (दोनों साइड बिल्कुल बराबर हैं - सिंगल '=' से वैल्यू डिब्बे में डाली जाती है, और डबल '==' से चेक किया जाता है कि दोनों बराबर हैं या नहीं!)</li>
          <li><code>!=</code> (बराबर नहीं है)</li>
        </ul>
      `,
      quiz: {
        question: "जावा में दो वैल्यूज को चेक करने के लिए कि क्या वे बराबर हैं (equal), किस चिन्ह का उपयोग किया जाता है?",
        options: [
          "A. =",
          "B. == ",
          "C. equalTo",
          "D. === "
        ],
        answer: 1,
        explanation: "सही! सिंगल '=' असाइनमेंट के लिए होता है (डिब्बे में वैल्यू डालने के लिए), और डबल '==' चेक करने के लिए होता है कि दोनों साइड बराबर हैं या नहीं।"
      },
      challenge: {
        instruction: "एक प्रोग्राम बनाएं जो बताए कि उम्मीदवार इंटरव्यू के लिए योग्य है या नहीं। उम्र सीमा 18 या उससे ज़्यादा होनी चाहिए। कंडीशन को पूरा कीजिए।",
        startCode: `public class Main {
    public static void main(String[] args) {
        int candidateAge = 21;
        
        // कंडीशन चेक करें अगर candidateAge 18 के बराबर या उससे बड़ी है
        if (candidateAge _______) {
            System.out.println("Eligible for Interview");
        } else {
            System.out.println("Not Eligible");
        }
    }
}`,
        solutionRegex: /(candidateAge\s*>=?\s*18|18\s*<=?\s*candidateAge)/,
        hint: "बड़ा या बराबर चेक करने के लिए: 'candidateAge >= 18' लिखें!"
      }
    },
    {
      id: "java-loops",
      title: "4. Loops (for & while)",
      subtitle: "Baar Baar Chalna (Repeating Tasks)",
      analogy: {
        title: "Gym Mein Pushups!",
        hindi: "आपके जिम ट्रेनर ने बोला, '10 पुश-अप्स लगाओ!' आप पहले पुश-अप से शुरू करते हैं (count = 1)। हर पुश-अप के बाद आप गिनती बढ़ाते हैं (count = count + 1)। जब तक गिनती 10 तक नहीं पहुंचती, आप पुश-अप्स करते रहते हैं। कोड में भी एक ही काम को बार-बार दोहराने के लिए हम **Loops** का उपयोग करते हैं।",
        english: "If your gym trainer tells you to do 10 push-ups, you start from count=1, do a push-up, increase the count by 1, and repeat this until you reach 10. In coding, repeating a task is done using **Loops**."
      },
      content: `
        <h3>जावा में for-loop का ढांचा (Syntax):</h3>
        <p>आइए 1 से 5 तक गिनती प्रिंट करने का कोड देखते हैं:</p>
        
        <pre><code class="language-java">for(int count = 1; count <= 5; count++) {
    System.out.println("गिनती: " + count);
}</code></pre>

        <h3>यह लूप कैसे चलता है (Step-by-Step)?</h3>
        <div class="steps-flow">
          <div class="step-node"><strong>चरण 1: शुरुआत (Initialize)</strong> -> <code>int count = 1</code> (मेमोरी में count नाम का डिब्बा बनता है और उसमें 1 जाता है)</div>
          <div class="step-node"><strong>चरण 2: कंडीशन चेक करना</strong> -> क्या <code>count <= 5</code> है? हाँ (1 छोटा है 5 से), इसलिए अंदर का कोड चलेगा और \"गिनती: 1\" प्रिंट होगा।</div>
          <div class="step-node"><strong>चरण 3: आगे बढ़ना (Increment)</strong> -> <code>count++</code> यानी count बढ़कर 2 हो जाता है।</div>
          <div class="step-node"><strong>चरण 4: दोहराना</strong> -> अब फिर चेक होगा: क्या 2 <= 5 है? हाँ! ऐसे ही चलते-चलते जब count 6 होगा, तो कंडीशन गलत (false) हो जाएगी और लूप रुक जाएगा!</div>
        </div>
      `,
      quiz: {
        question: "अगर हम जावा में किसी लूप को बिना रुकने वाली कंडीशन दे दें (जो कभी गलत न हो), तो क्या होगा?",
        options: [
          "A. कंप्यूटर अपने आप बंद हो जाएगा",
          "B. जावा कंपाइल करते समय एरर दे देगा",
          "C. लूप लगातार चलता रहेगा (Infinite Loop) और प्रोग्राम क्रैश हो सकता है",
          "D. लूप सिर्फ एक बार चलेगा"
        ],
        answer: 2,
        explanation: "बिल्कुल सही! अगर कंडीशन हमेशा सही रहेगी तो उसे इनफिनिट लूप (Infinite Loop) कहते हैं, प्रोग्राम रुकेगा नहीं और मेमोरी फुल हो जाएगी!"
      },
      challenge: {
        instruction: "चाय बनाने के लिए हमें 3 कप पानी उबालना है। लूप को ठीक कीजिए ताकि लूप 1 से लेकर 3 कप तक चले। '_______' को सही ऑपरेटर या बाउंड्री वैल्यू से भरें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        // लूप को तब तक चलाना है जब तक cup 3 के बराबर या छोटा हो
        for (int cup = 1; cup _______; cup++) {
            System.out.println("Adding Water Cup Number: " + cup);
        }
        System.out.println("Water is boiling!");
    }
}`,
        solutionRegex: /(cup\s*<=\s*3|cup\s*<\s*4)/,
        hint: "आपको कप को 3 तक ले जाना है। कंडीशन होनी चाहिए: 'cup <= 3'!"
      }
    },
    {
      id: "java-oops-pillar",
      title: "5. Basic OOPs Pillars",
      subtitle: "Object-Oriented Programming (Real World Mapping)",
      analogy: {
        title: "Real World Modeling",
        hindi: "OOPs जावा की सबसे बड़ी ताकत है। इसका सीधा सा मतलब है कि कंप्यूटर प्रोग्राम को वास्तविक दुनिया की चीज़ों की तरह डिज़ाइन करना। जैसे हमारे आस-पास कार, कुत्ता, मोबाइल फोन हैं, कोड में भी इन्हीं की तरह चीज़ें मॉडल की जाती हैं।",
        english: "OOPs is the heart of Java. It simply means designing code using real-world objects. Just like you see Cars, Dogs, and Phones in real life, OOPs allows us to model our code in the same way."
      },
      content: `
        <h3>OOPs के 4 मुख्य स्तंभ (इंटरव्यू में ज़रूर पूछा जाएगा!):</h3>
        
        <div class="oops-pillars">
          <div class="pillar-card">
            <h4>1. Inheritance (विरासत) 🧬</h4>
            <p>जैसे बच्चे को अपने माता-पिता से गुण मिलते हैं, वैसे ही कोड में हम एक क्लास (Parent) के बने-बनाए कोड को दूसरी क्लास (Child) में दोबारा उपयोग करते हैं। इसके लिए <code>extends</code> कीवर्ड का उपयोग होता है।</p>
          </div>

          <div class="pillar-card">
            <h4>2. Polymorphism (बहुरूपता) 🎭</h4>
            <p>एक ही चीज़ अलग-अलग परिस्थितियों में अलग व्यवहार करे। 'Many Forms'। जैसे <code>makeSound()</code> मेथड का नाम सेम है, पर कुत्ता 'भौंकने' की आवाज़ करेगा और बिल्ली 'म्याऊँ' करेगी।</p>
          </div>

          <div class="pillar-card">
            <h4>3. Encapsulation (सुरक्षा कैप्सूल) 💊</h4>
            <p>वेरिएबल्स को <code>private</code> बनाकर बाहरी गलत इस्तेमाल से बचाना। उन्हें देखने या बदलने के लिए पब्लिक <code>getter</code> और <code>setter</code> मेथड का उपयोग करना (जैसे बैंक लॉकर सिस्टम)।</p>
          </div>

          <div class="pillar-card">
            <h4>4. Abstraction (जटिलता छुपाना) 🚗</h4>
            <p>ज़रूरी जानकारी दिखाना और पीछे की जटिल काम करने के तरीके को छुपाना। जैसे कार का एक्सीलरेटर दबाना, पर इंजन अंदर फ़्यूल कैसे जला रहा है, उससे ड्राइवर को मतलब नहीं होता।</p>
          </div>
        </div>
      `,
      quiz: {
        question: "अगर हम पेरेंट क्लास के वेरिएबल्स और मेथड्स को चाइल्ड क्लास में उपयोग करना चाहते हैं बिना कोड दोबारा लिखे, तो कौन सा OOPs पिलर उपयोग हो रहा है?",
        options: [
          "A. Encapsulation",
          "B. Abstraction",
          "C. Inheritance",
          "D. Polymorphism"
        ],
        answer: 2,
        explanation: "बिल्कुल सही! इनहेरिटेंस (Inheritance) से हम बने-बनाए कोड को दोबारा इस्तेमाल करते हैं, जिससे समय और मेमोरी दोनों बचते हैं।"
      },
      challenge: {
        instruction: "नीचे Dog क्लास को Animal क्लास से इनहेरिट (Inherit) करना है। खाली स्थान में सही कीवर्ड भरें।",
        startCode: `class Animal {
    void eat() {
        System.out.println("Eating food...");
    }
}

// Dog क्लास को Animal से जोड़ना है
class Dog _______ Animal {
    void bark() {
        System.out.println("Sheru is barking!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat(); // यह Animal क्लास से आया है!
        d.bark();
    }
}`,
        solutionRegex: /class\s+Dog\s+extends\s+Animal/,
        hint: "जावा में एक क्लास को दूसरी क्लास से जोड़ने के लिए 'extends' कीवर्ड का उपयोग किया जाता है!"
      }
    },
    {
      id: "java-arrays-collections",
      title: "6. Arrays & Collections (ArrayList & HashMap)",
      subtitle: "Multiple Containers (Data Storing & Management)",
      analogy: {
        title: "Egg Tray vs Shopping Trolley",
        hindi: "मान लीजिए आपके पास 6 अंडों की ट्रे है (Array)। उसका साइज फिक्स है, आप उसमें 7वां अंडा नहीं रख सकते! लेकिन जब आप सुपरमार्केट में शॉपिंग ट्रॉली (ArrayList) लेते हैं, तो आप जितना चाहें सामान बढ़ा सकते हैं, ट्रॉली का साइज अपने आप बढ़ता चला जाता है! HashMap एक 'इंग्लिश-हिंदी डिक्शनरी' की तरह है—चाबी (Key) ढूंढो (जैसे 'Apple') तो अर्थ (Value) मिल जाएगा ('सेब')।",
        english: "An Array is like a fixed 6-egg tray; you can't resize it. An ArrayList is like a flexible shopping trolley that automatically expands. A HashMap is like a dictionary mapping unique keys to values."
      },
      content: `
        <h3>एरे और कलेक्शंस को समझें:</h3>
        
        <div class="analogy-box">
          <strong>1. Array (निश्चित आकार का):</strong>
          <pre><code class="language-java">int[] grades = new int[5]; // सिर्फ 5 संख्याएं स्टोर हो सकती हैं</code></pre>
          
          <strong>2. ArrayList (लचीला आकार):</strong>
          <p>इसमें डेटा अपनी ज़रूरत के हिसाब से घटाया या बढ़ाया जा सकता है:</p>
          <pre><code class="language-java">ArrayList<String> names = new ArrayList<>();
names.add("Rahul");
names.add("Priya"); // साइज अपने आप बढ़ता रहेगा!</code></pre>

          <strong>3. HashMap (जोड़े के रूप में डेटा):</strong>
          <p>डेटा को चाबी (Key) और वैल्यू (Value) के जोड़े में रखने के लिए:</p>
          <pre><code class="language-java">HashMap<String, Integer> phoneBook = new HashMap<>();
phoneBook.put("Rahul", 98765); // Rahul चाबी है, नंबर वैल्यू है</code></pre>
        </div>
      `,
      quiz: {
        question: "अगर आपको डेटा स्टोर करते समय बिल्कुल नहीं पता कि कुल कितने आइटम्स आएंगे (साइज फिक्स नहीं रखना है), तो आप इनमें से किसका उपयोग करेंगे?",
        options: [
          "A. सामान्य एरे (int[])",
          "B. स्ट्रिंग वेरिएबल्स (String)",
          "C. ऐरेलिस्ट (ArrayList)",
          "D. डबल डेटा टाइप (double)"
        ],
        answer: 2,
        explanation: "सही! ऐरेलिस्ट (ArrayList) का साइज डायनामिक होता है और इसमें आइटम्स ज़रूरत के हिसाब से बढ़ते रहते हैं।"
      },
      challenge: {
        instruction: "एक डायनामिक लिस्ट (ArrayList) में उम्मीदवार का नाम जोड़िए। खाली लाइन में सही सिंटैक्स भरकर लिस्ट में 'Amit' को जोड़ें।",
        startCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> candidates = new ArrayList<>();
        
        // Amit को लिस्ट में जोड़िए
        candidates._______("Amit");
        
        System.out.println("Total Candidates: " + candidates.size());
    }
}`,
        solutionRegex: /candidates\s*\.\s*add\s*\(\s*["']Amit["']\s*\)/,
        hint: "ArrayList में वैल्यू जोड़ने के लिए '.add(value)' मेथड का उपयोग किया जाता है!"
      }
    },
    {
      id: "java-advanced-oops",
      title: "7. Advanced OOPs (Interface & Abstract Class)",
      subtitle: "Designing Structures (Contracts in Code)",
      analogy: {
        title: "Legal Contract",
        hindi: "इंटरफ़ेस (Interface) एक कानूनी समझौते या एग्रीमेंट की तरह है। अगर आपने साइन किया है कि 'मैं घर बनाने वाला कॉन्ट्रैक्टर हूँ', तो सरकार ने लिख कर दे दिया कि आपको पिलर और छत बनानी पड़ेगी, पर यह आप पर निर्भर करता है कि आप किस ब्रांड का सीमेंट इस्तेमाल करें! इंटरफ़ेस में केवल नियम (methods) लिखे होते हैं, उनका असली काम चाइल्ड क्लास लिखती है।",
        english: "An Interface is like a legal agreement contract. It states WHAT must be built (e.g. methods like 'startEngine'), but leaves HOW to build it to the implementing class."
      },
      content: `
        <h3>Abstract Class और Interface में अंतर (इंटरव्यू का सबसे लोकप्रिय प्रश्न!):</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>फ़ीचर</th>
              <th>Interface</th>
              <th>Abstract Class</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>कीवर्ड</code></td>
              <td><code>interface</code> (लागू करने के लिए <code>implements</code>)</td>
              <td><code>abstract class</code> (लागू करने के लिए <code>extends</code>)</td>
            </tr>
            <tr>
              <td><code>मेथड्स</code></td>
              <td>इसमें केवल अमूर्त (abstract) मेथड्स होते हैं</td>
              <td>अमूर्त और सामान्य दोनों मेथड्स हो सकते हैं</td>
            </tr>
            <tr>
              <td><code>मल्टीपल इनहेरिटेंस</code></td>
              <td>एक क्लास एक से ज़्यादा इंटरफ़ेस लागू कर सकती है</td>
              <td>एक क्लास सिर्फ एक एब्सट्रैक्ट क्लास को इनहेरिट कर सकती है</td>
            </tr>
          </tbody>
        </table>
      `,
      quiz: {
        question: "जावा में किसी इंटरफ़ेस के नियमों को अपनी क्लास में लागू करने के लिए किस कीवर्ड का उपयोग किया जाता है?",
        options: [
          "A. extends",
          "B. implements",
          "C. interfaces",
          "D. abstract"
        ],
        answer: 1,
        explanation: "बिल्कुल सही! इंटरफ़ेस के नियमों को लागू करने के लिए 'implements' कीवर्ड का उपयोग किया जाता है, जबकि क्लास के लिए 'extends' का उपयोग होता है।"
      },
      challenge: {
        instruction: "नीचे डेवलपर क्लास में कोड को पूरा कीजिए। खाली स्थान में सही कीवर्ड भरें ताकि कंपनी के नियमों को लागू किया जा सके।",
        startCode: `interface ITCompany {
    void writeCode();
}

// Developer क्लास इंटरफ़ेस के नियमों को लागू करती है
class Developer _______ ITCompany {
    public void writeCode() {
        System.out.println("Writing Java codes...");
    }
}

public class Main {
    public static void main(String[] args) {
        Developer d = new Developer();
        d.writeCode();
    }
}`,
        solutionRegex: /class\s+Developer\s+implements\s+ITCompany/,
        hint: "इंटरफ़ेस के नियमों को लागू करने के लिए 'implements' का उपयोग करें!"
      }
    },
    {
      id: "java-exceptions",
      title: "8. Exception Handling",
      subtitle: "Suraksha Kavach (try-catch Blocks)",
      analogy: {
        title: "Driving with a Helmet!",
        hindi: "बाइक चलाते समय हेलमेट पहनना। हेलमेट पेट्रोल या बाइक की स्पीड नहीं बढ़ाता, पर अगर रास्ते में कभी एक्सीडेंट (कोई एरर या गड़बड़) हो जाए, तो सिर को फूटने (प्रोग्राम क्रैश होने) से बचा लेता है! जावा में जब हम try-catch ब्लॉक का उपयोग करते हैं, तो एरर आने पर भी प्रोग्राम अचानक बंद नहीं होता, बल्कि सुरक्षित चलता रहता है।",
        english: "Helmet safety! Wearing a helmet doesn't make the bike run faster, but if an accident (an Error/Exception) happens, it saves you. Similarly, try-catch blocks prevent your program from crashing abruptly."
      },
      content: `
        <h3>Try-Catch और एरर से सुरक्षा:</h3>
        
        <div class="analogy-box">
          <p>मान लीजिए आपका प्रोग्राम किसी संख्या को 0 से भाग (divide) कर रहा है। गणित में यह नामुमकिन है। जावा इस पर एरर (ArithmeticException) देता है। इसे ऐसे संभालें:</p>
          <pre><code class="language-java">try {
    int result = 10 / 0; // यहाँ एरर आने का खतरा है!
} catch (ArithmeticException e) {
    System.out.println("ओह! आप शून्य (0) से भाग नहीं कर सकते!");
} finally {
    System.out.println("यह लाइन तो हमेशा चलेगी ही!");
}</code></pre>
        </div>

        <p class="pro-tip">💡 <strong>इंटरव्यू के लिए टिप:</strong> <code>finally</code> ब्लॉक का उपयोग डेटाबेस कनेक्शन बंद करने या खुली हुई फाइलों को बंद करने जैसे ज़रूरी सफ़ाई के काम (cleanup code) के लिए किया जाता है।</p>
      `,
      quiz: {
        question: "एक्सेप्शन हैंडलिंग में, ऐसा कौन सा ब्लॉक है जो एरर आने पर भी और न आने पर भी, दोनों स्थितियों में हमेशा चलता है?",
        options: [
          "A. try block",
          "B. catch block",
          "C. finally block",
          "D. throws block"
        ],
        answer: 2,
        explanation: "बिल्कुल सही! 'finally' ब्लॉक हमेशा चलेगा, चाहे प्रोग्राम में एरर आए या न आए।"
      },
      challenge: {
        instruction: "प्रोग्राम को भाग-बाय-ज़ीरो एरर से क्रैश होने से बचाने के लिए catch कीवर्ड लगाइए। खाली स्थान भरें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        try {
            int a = 50;
            int b = 0;
            int result = a / b;
        } _______ (ArithmeticException e) {
            System.out.println("Error handled safely!");
        }
    }
}`,
        solutionRegex: /catch\s*\(\s*ArithmeticException\s+e\s*\)/,
        hint: "एरर को पकड़ने के लिए 'catch(ArithmeticException e)' लिखें!"
      }
    },
    {
      id: "java-sql",
      title: "9. SQL & Databases",
      subtitle: "Permanently Data Store Karna (Tables & Rows)",
      analogy: {
        title: "Excel Sheets",
        hindi: "आपके जावा प्रोग्राम के वेरिएबल्स तो केवल अस्थाई रूप से चलते हैं (कंप्यूटर बंद, तो डेटा खत्म!)। हमेशा के लिए डेटा सुरक्षित रखने के लिए हमें **डेटाबेस (Database)** की ज़रूरत होती है। डेटाबेस एक बड़ी एक्सेल शीट की तरह है, जिसमें टेबल्स (sheets) होती हैं और कॉलम/रो के रूप में जानकारी सुरक्षित रहती है।",
        english: "Java variables store data in RAM (temporary). To save data permanently even after computer restarts, we use a Database, which acts like an organized digital Excel Sheet."
      },
      content: `
        <h3>इंटरव्यू के लिए ज़रूरी बेसिक SQL कमांड्स:</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>काम</th>
              <th>SQL कमांड</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>डेटा देखना</strong></td>
              <td><code>SELECT * FROM table;</code></td>
              <td>सभी यूज़र्स का डेटा एक साथ देखने के लिए</td>
            </tr>
            <tr>
              <td><strong>नया डेटा जोड़ना</strong></td>
              <td><code>INSERT INTO users VALUES(...);</code></td>
              <td>नया कैंडिडेट लिस्ट में शामिल करने के लिए</td>
            </tr>
            <tr>
              <td><strong>डेटा फिल्टर करना</strong></td>
              <td><code>SELECT * WHERE age > 18;</code></td>
              <td>18 साल से ऊपर के लोगों की लिस्ट देखने के लिए</td>
            </tr>
          </tbody>
        </table>

        <div class="analogy-box error-spotter">
          <h4>💡 JDBC (Java Database Connectivity):</h4>
          <p>जावा प्रोग्राम को सीधे डेटाबेस से जोड़ने वाले माध्यम को **JDBC ड्राइवर** कहा जाता है। यह दोनों के बीच एक पुल का काम करता है।</p>
        </div>
      `,
      quiz: {
        question: "अगर हमें डेटाबेस टेबल से किसी 'Rahul' नाम के कर्मचारी की पूरी जानकारी देखनी है, तो कौन सी SQL क्वेरी बिल्कुल सही है?",
        options: [
          "A. GET Rahul FROM employees;",
          "B. SELECT * FROM employees WHERE name = 'Rahul';",
          "C. READ FROM employees name = 'Rahul';",
          "D. FIND name = 'Rahul' IN employees;"
        ],
        answer: 1,
        explanation: "सही चुना! SQL में रिकॉर्ड्स देखने के लिए SELECT और शर्तों के लिए WHERE का उपयोग किया जाता है।"
      },
      challenge: null
    },
    {
      id: "java-springboot",
      title: "10. Spring Boot Framework",
      subtitle: "Building Enterprise Web Applications (The Professional Developer)",
      analogy: {
        title: "The Restaurant Setup",
        hindi: "मान लीजिए आप एक बड़ा रेस्टोरेंट खोलना चाहते हैं। अगर आप गैस, बिलिंग मशीन, बर्तन सब खाली ज़मीन पर खुद खदान से खोदकर स्क्रैच से बनाएंगे, तो सालों लग जाएंगे। इसके बजाय, अगर तैयार मॉड्यूलर सेटअप (Spring Boot) मिले, जिसमें गैस चालू है, बर्तन रेडी हैं—आपको सिर्फ स्वादिष्ट व्यंजन (Business Logic) पकाना है! स्प्रिंग बूट बैकएंड सर्वर बनाने के लिए तैयार ढांचा देता है।",
        english: "Spring Boot is like a fully modular restaurant setup. It handles all basic server configurations automatically, allowing developers to focus solely on writing business logic rather than configuration code."
      },
      content: `
        <h3>वेबसाइट/ऐप्स का MVC आर्किटेक्चर:</h3>
        <p>स्प्रिंग बूट ऐप्स मुख्य रूप से इन तीन परतों (Layers) में बांटे जाते हैं:</p>
        
        <div class="oops-pillars">
          <div class="pillar-card">
            <h4>1. Model (डेटा की परत) 🗄️</h4>
            <p>डेटाबेस की तालिकाओं (tables) को सीधे जावा वेरिएबल्स से जोड़ने वाली क्लासेस।</p>
          </div>

          <div class="pillar-card">
            <h4>2. Controller (मैनेजर) 🛜</h4>
            <p>यूज़र की रिक्वेस्ट (APIs जैसे GET/POST) को स्वीकार करके अंदरूनी सिस्टम को भेजने वाला गेटवे।</p>
          </div>

          <div class="pillar-card">
            <h4>3. Service (असली दिमाग) ⚙️</h4>
            <p>सारी कैलकुलेशन और बिज़नेस लॉजिक इसी परत में लिखा जाता है ताकि सुरक्षा बनी रहे।</p>
          </div>
        </div>
      `,
      quiz: {
        question: "जावा डेवलपर को स्प्रिंग बूट फ्रेमवर्क का उपयोग करने का सबसे बड़ा फायदा क्या मिलता है?",
        options: [
          "A. इससे प्रोग्राम बहुत तेज़ चलता है",
          "B. यह पहले से बने ढांचे (auto-configuration) से प्रोजेक्ट सेटअप का 90% समय बचा देता है",
          "C. यह जावा का कोड अपने आप टाइप कर देता है",
          "D. यह स्क्रीन पर डिज़ाइन को सुंदर बना देता है"
        ],
        answer: 1,
        explanation: "सही! स्प्रिंग बूट सब कुछ पहले से कॉन्फ़िगर कर देता है जिससे डेवलपर को बिना समय गंवाए सीधे बैकएंड कोड लिखने में मदद मिलती है।"
      },
      challenge: null
    },
    {
      id: "java-logic-oddeven",
      title: "11. Logic: Odd or Even? (सम या विषम?)",
      subtitle: "Basic Logic Building (Remainder Math)",
      analogy: {
        title: "Samosa Distribution!",
        hindi: "मान लीजिए आपके पास 10 समोसे हैं। यदि आप उन्हें 2 दोस्तों में बिल्कुल बराबर (5-5) बांट पाते हैं और एक भी समोसा शेष (remainder) नहीं बचता, तो वह एक **Even** नंबर है। अगर 1 समोसा बच जाए, तो वह **Odd** नंबर है। जावा में मॉडुलस ऑपरेटर `%` उपयोग होता है जो हमें शेषफल (remainder) निकाल के देता है।",
        english: "If you divide a number by 2 and get a remainder of 0, it is an **Even** number. If the remainder is 1, it is **Odd**. In Java, we use the `%` (modulo) operator to check this remainder."
      },
      content: `
        <h3>लॉजिक का एक्सप्लेनेशन:</h3>
        <p>किसी भी नंबर को 2 से भाग देकर शेषफल चेक करने का कोड:</p>
        <pre><code class="language-java">int number = 10;
if (number % 2 == 0) {
    System.out.println("Even Number");
} else {
    System.out.println("Odd Number");
}</code></pre>
      `,
      quiz: {
        question: "जावा में मॉडुलस ऑपरेटर '%' का असली काम क्या होता है?",
        options: [
          "A. दो संख्याओं को आपस में जोड़ना",
          "B. भाग देने के बाद बचा हुआ शेषफल (Remainder) निकालना",
          "C. प्रतिशत (Percentage) निकालना",
          "D. कंप्यूटर की स्क्रीन को साफ़ करना"
        ],
        answer: 1,
        explanation: "बिल्कुल सही! मॉडुलस '%' केवल भाग देने के बाद बचा हुआ शेषफल (remainder) निकालता है।"
      },
      challenge: {
        instruction: "प्रोग्राम को ठीक कीजिए ताकि वह चेक कर सके कि नंबर 15 विषम (odd) है या सम (even)। खाली स्थान भरें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        int num = 15;
        
        // खाली स्थान भरकर num को 2 से मोड (modulo) करें
        if (num _______ == 0) {
            System.out.println("Even");
        } else {
            System.out.println("Odd");
        }
    }
}`,
        solutionRegex: /num\s*%\s*2/,
        hint: "शेषफल निकालने के लिए 'num % 2' का उपयोग करें!"
      }
    },
    {
      id: "java-logic-factorial",
      title: "12. Logic: Factorial of a Number",
      subtitle: "Loop Cumulative Multiplication (गुणांक का संचय)",
      analogy: {
        title: "Countdown Multiplication",
        hindi: "फैक्टोरियल (Factorial) का मतलब है उस संख्या से उल्टी गिनती शुरू करके 1 तक के सभी नंबर्स का आपस में गुणा करना। जैसे 4 का फैक्टोरियल: <code>4! = 4 * 3 * 2 * 1 = 24</code>। हम एक लूप का उपयोग करके हर कदम पर पिछले परिणाम को आगे गुणा करते जाते हैं।",
        english: "A factorial is the multiplication of all whole numbers from our chosen number down to 1. E.g. 4! = 4 * 3 * 2 * 1 = 24. We use loops to accumulate these multiplications step-by-step."
      },
      content: `
        <h3>फैक्टोरियल का गणितीय लॉजिक:</h3>
        <p>लूप में गुणा करने का उदाहरण:</p>
        <pre><code class="language-java">int num = 5;
int fact = 1;
for (int i = 1; i <= num; i++) {
    fact = fact * i; // पिछले परिणाम को 'i' से गुणा करते रहना
}
System.out.println("Factorial: " + fact); // आउटपुट: 120</code></pre>
      `,
      quiz: {
        question: "अगर फैक्टोरियल की शुरुआती वैल्यू 'int fact = 0;' कर दी जाए, तो अंतिम परिणाम क्या आएगा?",
        options: [
          "A. संख्या का दोगुना",
          "B. सही परिणाम आएगा",
          "C. हमेशा 0 (ज़ीरो) ही आएगा, क्योंकि किसी भी संख्या को ज़ीरो से गुणा करने पर वह ज़ीरो हो जाती है",
          "D. प्रोग्राम एरर देगा"
        ],
        answer: 2,
        explanation: "सही! गुणे की श्रृंखला में शुरुआती वैल्यू 1 होनी चाहिए, ज़ीरो करने पर पूरा गुणा ज़ीरो हो जाएगा।"
      },
      challenge: {
        instruction: "फैक्टोरियल का गुणा संचित करने के लिए खाली स्थान भरें। 'fact' को 'i' से गुणा करें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        int num = 4;
        int fact = 1;
        
        for (int i = 1; i <= num; i++) {
            // fact को i से गुणा करके सेव करें
            fact = _______;
        }
        
        System.out.println("Factorial: " + fact);
    }
}`,
        solutionRegex: /(fact\s*[*]\s*i|fact\s*[*]=\s*i)/,
        hint: "खाली स्थान में 'fact * i' लिखें!"
      }
    },
    {
      id: "java-logic-reverse",
      title: "13. Logic: Reverse a String",
      subtitle: "Backwards Traversal (अक्षरों को उल्टा पलटना)",
      analogy: {
        title: "Mirror text reading",
        hindi: "आपके पास 'JAVA' शब्द है। आप चाहते हैं कि आखिरी अक्षर 'A' पहले आए, फिर 'V', फिर 'A', फिर 'J'। यानी हम स्ट्रिंग के आखिरी इंडेक्स (length - 1) से उल्टी दिशा में लूप चलाते हुए इंडेक्स 0 तक जाते हैं और अक्षरों को उल्टा जोड़ते हैं।",
        english: "To reverse a String like 'JAVA' into 'AVAJ', we traverse the letters backwards, starting from the last index (length - 1) and loop down to index 0, building the new text character by character."
      },
      content: `
        <h3>स्ट्रिंग को उलटने का तरीका:</h3>
        <p>जावा में उल्टा लूप चलाने का कोड:</p>
        <pre><code class="language-java">String str = "HELLO";
String rev = "";
for (int i = str.length() - 1; i >= 0; i--) {
    rev = rev + str.charAt(i); // पीछे से एक-एक अक्षर जोड़ना
}
System.out.println(rev); // आउटपुट: OLLEH</code></pre>
      `,
      quiz: {
        question: "अगर आप किसी स्ट्रिंग में उसके साइज (length) से बाहर के अक्षर को देखने की कोशिश करेंगे, तो जावा कौन सा एरर देगा?",
        options: [
          "A. NullPointerException",
          "B. StringIndexOutOfBoundsException",
          "C. ArithmeticException",
          "D. OutOfMemoryException"
        ],
        answer: 1,
        explanation: "बिल्कुल सही! सीमा के बाहर इंडेक्स पर जाने से StringIndexOutOfBoundsException आता है।"
      },
      challenge: {
        instruction: "उल्टे लूप की कंडीशन को ठीक करें ताकि वह इंडेक्स 0 तक सुरक्षित चले। खाली स्थान भरें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        String str = "JAVA";
        String reversed = "";
        
        // कंडीशन को पूरा करें (i की वैल्यू 0 के बराबर या बड़ी होनी चाहिए)
        for (int i = str.length() - 1; i _______; i--) {
            reversed = reversed + str.charAt(i);
        }
        
        System.out.println("Reversed: " + reversed);
    }
}`,
        solutionRegex: /i\s*>=\s*0/,
        hint: "लूप को 0 तक चलाने के लिए 'i >= 0' का उपयोग करें!"
      }
    },
    {
      id: "java-logic-fizzbuzz",
      title: "14. Logic: The Famous FizzBuzz Test",
      subtitle: "Standard Selection Filters (इंटरव्यू का सबसे प्रसिद्ध टेस्ट)",
      analogy: {
        title: "Dukandar ka game",
        hindi: "यह कोडिंग इंटरव्यू का दुनिया का सबसे प्रसिद्ध बुनियादी सवाल है। 1 से 15 तक गिनती करनी है, पर नियम यह है: यदि संख्या 3 से भाग हो, तो 'Fizz' बोलें। यदि 5 से भाग हो, तो 'Buzz' बोलें। और यदि 3 और 5 दोनों से भाग हो (जैसे 15), तो 'FizzBuzz' बोलें।",
        english: "The famous FizzBuzz! Print numbers up to N, but for multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', and for multiples of both print 'FizzBuzz'. This tests clean conditional order setups."
      },
      content: `
        <h3>शर्तों का क्रम (Order of Conditions) सबसे ज़रूरी है:</h3>
        <p>अगर आप 3 और 5 दोनों का चेक सबसे ऊपर नहीं लगाएंगे, तो 15 के आने पर केवल 'Fizz' प्रिंट होकर प्रोग्राम आगे बढ़ जाएगा, जो कि गलत होगा! इसलिए:</p>
        <pre><code class="language-java">// सबसे पहले दोनों का चेक ज़रूरी है!
if (num % 3 == 0 && num % 5 == 0) {
    System.out.println("FizzBuzz");
} else if (num % 3 == 0) {
    System.out.println("Fizz");
} else if (num % 5 == 0) {
    System.out.println("Buzz");
}</code></pre>
      `,
      quiz: {
        question: "FizzBuzz लॉजिक लिखते समय सबसे आम गलती क्या होती है?",
        options: [
          "A. नंबर को 0 से भाग कर देना",
          "B. 3 और 5 दोनों से भाग होने की शर्त (FizzBuzz) को लूप में सबसे अंत में लिखना",
          "C. लूप का उपयोग न करना",
          "D. प्रोग्राम को बंद कर देना"
        ],
        answer: 1,
        explanation: "सही! अगर दोनों से भाग होने की शर्त अंत में लिखी तो 15 आने पर भी केवल 'Fizz' प्रिंट हो जाएगा।"
      },
      challenge: {
        instruction: "5 से भाग होने पर क्या प्रिंट होना चाहिए, उसे खाली स्थान में भरें (केवल शब्द लिखें)।",
        startCode: `public class Main {
    public static void main(String[] args) {
        int n = 15;
        if (n % 3 == 0 && n % 5 == 0) {
            System.out.println("FizzBuzz");
        } else if (n % 3 == 0) {
            System.out.println("Fizz");
        } else if (n % 5 == 0) {
            // यहाँ 5 से भाग होने वाला शब्द भरें
            System.out.println("_______");
        }
    }
}`,
        solutionRegex: /Buzz/,
        hint: "खाली स्थान में 'Buzz' भरें!"
      }
    },
    {
      id: "java-logic-bubblesort",
      title: "15. DSA: Bubble Sort Algorithm",
      subtitle: "Sorting Arrays (अंडों को सही क्रम में सजाना)",
      analogy: {
        title: "Sorting Assembly Heights!",
        hindi: "स्कूल की प्रार्थना सभा में अलग-अलग हाइट <code>{5, 2, 8, 1}</code> के 4 छात्र खड़े हैं। हमारा काम है: पड़ोसी छात्रों की तुलना करना, और यदि बाईं तरफ वाला छात्र दाईं तरफ वाले से लंबा है, तो दोनों की जगह आपस में अदल-बदल (swap) कर देना। इसे बार-बार करने से सबसे लंबा छात्र सबसे पीछे चला जाता है और ऐरे सॉर्ट (sort) हो जाता है।",
        english: "Imagine lineup of 4 students with random heights. We compare neighbors, swap them if the left is taller than the right. Repeating this multiple times bubbles up the tallest to the end, sorting the array."
      },
      content: `
        <h3>बबल सॉर्ट का लूप और स्वैपिंग (Swapping):</h3>
        <p>जावा में दो वैल्यूज को आपस में बदलने का लॉजिक:</p>
        <pre><code class="language-java">int[] arr = {5, 2, 8, 1};
for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j+1]) {
            // temp वेरिएबल की मदद से वैल्यूज बदलना
            int temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1] = temp;
        }
    }
}</code></pre>
      `,
      quiz: {
        question: "वैल्यूज बदलते (swapping) समय 'int temp = arr[j];' जैसे तीसरे खाली वेरिएबल (temporary box) की ज़रूरत क्यों होती है?",
        options: [
          "A. कंप्यूटर की मेमोरी साफ़ करने के लिए",
          "B. ताकि वैल्यूज अदल-बदल करते समय कोई वैल्यू गुम/नष्ट न हो जाए (एक वैल्यू को सुरक्षित रखने के लिए)",
          "C. लूप को रोकने के लिए",
          "D. कंप्यूटर की स्क्रीन बंद करने के लिए"
        ],
        answer: 1,
        explanation: "सही! बिना तीसरे वेरिएबल के वैल्यू बदलने से एक वैल्यू हमेशा के लिए नष्ट हो जाएगी, इसलिए उसे सुरक्षित रखने के लिए temp वेरिएबल ज़रूरी है।"
      },
      challenge: {
        instruction: "वैल्यू बदलने (Swapping) के लॉजिक को पूरा कीजिए। खाली स्थान में सही वेरिएबल का नाम भरें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {5, 2, 8, 1};
        
        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j+1]) {
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    // arr[j+1] को सुरक्षित रखी हुई वैल्यू असाइन करें
                    arr[j+1] = _______;
                }
            }
        }
        System.out.println("Sorted first element: " + arr[0]);
    }
}`,
        solutionRegex: /temp/,
        hint: "सुरक्षित रखी हुई वैल्यू 'temp' वेरिएबल में है, खाली स्थान में 'temp' भरें!"
      }
    },
    {
      id: "java-logic-git",
      title: "16. Git & GitHub: Code Sharing & Version Control",
      subtitle: "Version Control Systems (कोड का बैकअप और शेयरिंग)",
      analogy: {
        title: "WhatsApp Backup vs Google Drive",
        hindi: "सोचिए आप अपने फोन का व्हाट्सएप चैट बैकअप (WhatsApp Backup) लेते हैं ताकि फोन चोरी होने पर सारा डेटा वापस मिल सके। **Git** भी आपके कोड का एक टाइम-मशीन बैकअप है। जब भी आप कोई बदलाव सेव करते हैं, उसे **Commit** कहते हैं। और **GitHub** एक गूगल ड्राइव (Google Drive) की तरह है, जहाँ आपका सारा बैकअप सुरक्षित क्लाउड पर सेव रहता है ताकि आप पूरी दुनिया के साथ अपना कोड शेयर कर सकें और वेर्सल (Vercel) पर लाइव होस्ट कर सकें!",
        english: "Think of Git like a WhatsApp backup that saves history milestones (Commits) of your work. GitHub is like Google Drive on the internet, where your safe repositories are hosted, allowing you to share code and deploy live to Vercel instantly!"
      },
      content: `
        <h3>जावा डेवलपर्स के लिए ज़रूरी बेसिक गिट कमांड्स (Git Commands):</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>कमांड (Command)</th>
              <th>क्या काम करता है?</th>
              <th>एनालॉजी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>git init</code></td>
              <td>नए गिट प्रोजेक्ट (Repository) की शुरुआत करना</td>
              <td>एक नया व्हाट्सएप ग्रुप या बैकअप फोल्डर खोलना</td>
            </tr>
            <tr>
              <td><code>git add .</code></td>
              <td>सभी बदले हुए फाइलों को बैकअप लिस्ट में शामिल करना</td>
              <td>फोटोज और चैट्स को बैकअप के लिए सिलेक्ट करना</td>
            </tr>
            <tr>
              <td><code>git commit -m "first backup"</code></td>
              <td>एक मैसेज के साथ बैकअप को ताला लगाकर सेव करना</td>
              <td>बैकअप को ताला लगाकर सेव बटन दबाना</td>
            </tr>
            <tr>
              <td><code>git push origin main</code></td>
              <td>अपने कंप्यूटर के बैकअप को इंटरनेट (GitHub) पर अपलोड करना</td>
              <td>लोकल बैकअप को गूगल ड्राइव क्लाउड पर अपलोड करना</td>
            </tr>
          </tbody>
        </table>

        <div class="analogy-box alert-yellow">
          <strong>⚡ Vercel Deployment Concept:</strong><br>
          वेर्सल (Vercel) गिटहब (GitHub) से सीधे जुड़ा होता है। जब भी आप गिटहब पर कोड अपलोड (git push) करेंगे, वेर्सल अपने आप नया कोड लेकर आपकी लाइव वेबसाइट को बदल देगा (CI/CD - Continuous Integration)!
        </div>
      `,
      quiz: {
        question: "अगर आपको अपने कंप्यूटर पर किए गए बदलावों को एक संदेश (Message) के साथ सुरक्षित रूप से गिट (Git) हिस्ट्री में लॉक करना है, तो आप कौन सा कमांड यूज़ करेंगे?",
        options: [
          "A. git init",
          "B. git push",
          "C. git commit -m 'Message'",
          "D. git add ."
        ],
        answer: 2,
        explanation: "बिल्कुल सही! 'git commit -m' कमांड आपके बदलावों को एक संदेश के साथ गिट रिपोजिटरी हिस्ट्री में लॉक कर देता है।"
      },
      challenge: {
        instruction: "खाली स्थान को सही कमांड कीवर्ड से भरें ताकि प्रोजेक्ट बैकअप को एक संदेश के साथ सेव किया जा सके। '_______' को रिप्लेस करें।",
        startCode: `public class Main {
    public static void main(String[] args) {
        // प्रोजेक्ट को लॉक/सेव करने का सही गिट कीवर्ड लिखिए
        String command = "git _______ -m 'Initial Commit'";
        System.out.println("Command to execute: " + command);
    }
}`,
        solutionRegex: /commit/,
        hint: "बैकअप सेव करने वाले लॉक कीवर्ड का नाम 'commit' है!"
      }
    }
  ],
  english: [
    {
      id: "eng-sentence",
      title: "1. The Skeleton of a Sentence",
      subtitle: "Vakya Ka Dacha (Subject + Verb + Object)",
      analogy: {
        title: "Human Skeleton vs Sentence Skeleton",
        hindi: "जैसे हमारे शरीर को खड़ा रखने के लिए कंकाल (haddiyon ka dacha) चाहिए, वैसे ही इंग्लिश में कोई भी वाक्य (Sentence) बनाने के लिए तीन जरूरी खंभे चाहिए होते हैं: **Subject (काम करने वाला)**, **Verb (क्रिया/काम)**, और **Object (जिस पर काम हो रहा हो)**।",
        english: "Just like our body needs a skeleton to stand, an English sentence needs a basic framework to make sense: **Subject + Verb + Object**."
      },
      content: `
        <h3>आइए इसे आसानी से समझें:</h3>
        
        <div class="skeleton-visual">
          <div class="sk-part sub"><strong>Subject (Sub)</strong><br>काम करने वाला (Karta)<br><em>उदाहरण: Rahul, She, Dog</em></div>
          <div class="sk-part sym">+</div>
          <div class="sk-part vb"><strong>Verb (Vb)</strong><br>काम / क्रिया (Action)<br><em>उदाहरण: plays, reads, runs</em></div>
          <div class="sk-part sym">+</div>
          <div class="sk-part obj"><strong>Object (Obj)</strong><br>जिस पर असर हो (Karma)<br><em>उदाहरण: cricket, book, food</em></div>
        </div>

        <div class="analogy-box">
          <p><strong>उदाहरण (Example):</strong></p>
          <p>👉 <em>Rahul plays cricket.</em></p>
          <ul>
            <li><strong>Subject:</strong> Rahul (क्योंकि राहुल क्रिकेट खेलने का काम कर रहा है)।</li>
            <li><strong>Verb:</strong> plays (खेलना एक काम/एक्शन है)।</li>
            <li><strong>Object:</strong> cricket (काम का असर क्रिकेट खेल पर हो रहा है)।</li>
          </ul>
        </div>

        <p class="pro-tip">⚠️ <strong>हिंदी और इंग्लिश वाक्य में अंतर:</strong> हिंदी में हम बोलते हैं - <em>'राहुल क्रिकेट खेलता है'</em> (Subject + Object + Verb)। पर इंग्लिश में यह बदल जाता है: <em>'Rahul plays cricket'</em> (Subject + Verb + Object)। हमेशा याद रखें कि काम दर्शाने वाला शब्द (Verb) बीच में आएगा!</p>
      `,
      quiz: {
        question: "'She learns Java' इस वाक्य में 'learns' (सीखना) क्या है?",
        options: [
          "A. Subject (कर्ता)",
          "B. Object (कर्म)",
          "C. Verb (काम / क्रिया)",
          "D. Pronoun"
        ],
        answer: 2,
        explanation: "सही! 'learns' (सीखना) एक एक्शन या काम है, इसलिए यह 'Verb' है।"
      },
      challenge: null
    },
    {
      id: "eng-tenses",
      title: "2. Tenses Made Simple",
      subtitle: "Samay Aur Kaal (Past, Present & Future)",
      analogy: {
        title: "Timeline of Life",
        hindi: "टेंस (Tenses) से लोग इसलिए डरते हैं क्योंकि स्कूल में उन्हें केवल नियम रटवाए जाते हैं। सोचिए टेंस बस एक **समय की रेखा (Timeline)** है। जो बीत गया वो पास्ट (Past), जो अभी हो रहा है वो प्रेजेंट (Present), और जो आने वाला है वो फ्यूचर (Future)। इंटरव्यू के लिए इसका सबसे सरल उपयोग सीखना है।",
        english: "Don't fear tenses! Think of it as a life timeline. Yesterday was Past, Today is Present, Tomorrow is Future. Let's learn it strictly for day-to-day conversation and interviews."
      },
      content: `
        <h3>इंटरव्यू के लिए 3 सबसे महत्वपूर्ण टेंस (Tenses):</h3>
        
        <div class="tense-cards">
          <div class="tense-card">
            <span class="badge present">Present (अभी)</span>
            <h4>Present Simple (रोज़ की आदतें/सत्य)</h4>
            <p>जो काम आप रोजाना करते हैं।</p>
            <p><strong>नियम:</strong> Sub + Verb(s/es) + Obj</p>
            <p>✅ <em>"I code in Java every day."</em> (मैं रोज़ जावा में कोड करता हूँ।)</p>
            <p class="warning">❌ ऐसा न कहें: "I coding in Java every day."</p>
          </div>

          <div class="tense-card">
            <span class="badge past">Past (जो बीत गया)</span>
            <h4>Past Simple (पूरा हो चुका काम)</h4>
            <p>जो काम पहले खत्म हो चुका है (जैसे कॉलेज पूरा करना, पुराना प्रोजेक्ट)।</p>
            <p><strong>नियम:</strong> Sub + Verb(2nd Form) + Obj</p>
            <p>✅ <em>"I completed my college in 2025."</em> (मैंने 2025 में कॉलेज पूरा किया।)</p>
            <p class="warning">❌ ऐसा न कहें: "I complete my college in 2025." (हमेशा completed यानी 2nd form का उपयोग करें!)</p>
          </div>

          <div class="tense-card">
            <span class="badge future">Future (आने वाला कल)</span>
            <h4>Future Simple (आगे के प्लान्स)</h4>
            <p>आगे के करियर लक्ष्यों के बारे में बताने के लिए।</p>
            <p><strong>नियम:</strong> Sub + Will + Verb(1st Form) + Obj</p>
            <p>✅ <em>"I will join as a Java developer."</em> (मैं जावा डेवलपर की तरह जॉइन करूँगा।)</p>
          </div>
        </div>

        <div class="analogy-box error-spotter">
          <h4>💡 इंटरव्यू में होने वाली सबसे बड़ी गलती:</h4>
          <p>इंटरव्यू में अक्सर पूछा जाता है: <em>"अपने अनुभव के बारे में बताएं।"</em><br>
          बहुत से लोग बोलते हैं: <strong>"I am having 2 years of experience."</strong> (ग्रामर के हिसाब से यह बिल्कुल गलत है!)<br>
          <strong>सही तरीका:</strong> <strong>"I have 2 years of experience."</strong> या <strong>"I have learned Java for 1 year."</strong></p>
        </div>
      `,
      quiz: {
        question: "अगर आपको इंग्लिश में बोलना है कि 'मैंने कल एक क्लास अटेंड की (Past)', तो सही वाक्य क्या होगा?",
        options: [
          "A. I attend a class yesterday.",
          "B. I am attending a class yesterday.",
          "C. I attended a class yesterday.",
          "D. I will attend a class yesterday."
        ],
        answer: 2,
        explanation: "सही चुना! बीते हुए कल (yesterday) की बात हो रही है, इसलिए वर्ब की सेकंड फॉर्म (attended) का उपयोग होगा।"
      },
      challenge: null
    },
    {
      id: "eng-helpers",
      title: "3. Confusing Helping Verbs",
      subtitle: "Is/Am/Are, Was/Were, Has/Have Ka Sahi Use",
      analogy: {
        title: "Bridge Builders",
        hindi: "हेल्पिंग वर्ब्स (Helping verbs) पुल की तरह होते हैं जो काम करने वाले (Subject) को उसके काम से जोड़ते हैं। अगर आप गलत पुल चुनेंगे, तो वाक्य डूब जाएगा! आइए एक आसान चीट शीट से सारा कन्फ्यूजन हमेशा के लिए दूर करते हैं।",
        english: "Helping verbs are like bridges connecting the Subject to their action. Choosing the wrong bridge crashes the sentence! Let's clear the confusion once and for all with a simple table."
      },
      content: `
        <h3>हेल्पिंग वर्ब्स की सबसे आसान चीट शीट:</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>Subject Type</th>
              <th>Present (अभी)</th>
              <th>Past (बीता कल)</th>
              <th>Possession (पास होना)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>I (मैं)</strong></td>
              <td><code>am</code> <br><em>"I am a coder."</em></td>
              <td><code>was</code> <br><em>"I was a student."</em></td>
              <td><code>have</code> <br><em>"I have a laptop."</em></td>
            </tr>
            <tr>
              <td><strong>Singular (एक व्यक्ति - He, She, It, Rahul)</strong></td>
              <td><code>is</code> <br><em>"He is learning."</em></td>
              <td><code>was</code> <br><em>"She was present."</em></td>
              <td><code>has</code> <br><em>"He has a degree."</em></td>
            </tr>
            <tr>
              <td><strong>Plural (एक से ज़्यादा - We, They, You)</strong></td>
              <td><code>are</code> <br><em>"We are ready."</em></td>
              <td><code>were</code> <br><em>"They were online."</em></td>
              <td><code>have</code> <br><em>"They have doubts."</em></td>
            </tr>
          </tbody>
        </table>

        <div class="analogy-box alert-yellow">
          <strong>⚠️ HAS और HAVE में कन्फ्यूज न हों:</strong><br>
          एक व्यक्ति (He/She/Name) के साथ हमेशा **HAS** लगता है। <br>
          एक से ज़्यादा लोगों (We/They) और 'I' तथा 'You' के साथ हमेशा **HAVE** लगता है।
        </div>
      `,
      quiz: {
        question: "खाली स्थान भरें: 'She ____ a solid foundation in Java programming.' (उसके पास मजबूत बेस है)",
        options: [
          "A. have",
          "B. has",
          "C. having",
          "D. is"
        ],
        answer: 1,
        explanation: "सही! 'She' सिंगुलर (एक व्यक्ति) है, इसलिए पास होने (possession) को दर्शाने के लिए 'has' का उपयोग होगा।"
      },
      challenge: null
    },
    {
      id: "eng-voice",
      title: "4. Active vs Passive Voice",
      subtitle: "Direct vs Indirect Speaking (Confidence Booster)",
      analogy: {
        title: "Pointing the Finger",
        hindi: "एक्टिव वॉइस (Active voice) बोलते समय काम करने वाला (Subject) सबसे पहले आता है, जो दिखाता है कि आप एक्टिव और आत्मविश्वासी हैं। पैसिव वॉइस में काम को पहले रखा जाता है। इंटरव्यू में हमेशा एक्टिव वॉइस का उपयोग करें, यह सुनने में सीधा और दमदार लगता है।",
        english: "Active voice places the actor first, highlighting your confidence. Passive voice highlights the action. Using active voice in interviews makes you sound dynamic, proactive, and clear."
      },
      content: `
        <h3>इंटरव्यू के लिए दोनों में तुलना:</h3>
        
        <table class="premium-table">
          <thead>
            <tr>
              <th>Voice Mode</th>
              <th>असर (Tone Impact)</th>
              <th>उदाहरण (Example)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Active (हमेशा उपयोग करें)</strong></td>
              <td>आत्मविश्वास से भरा, सीधा और स्पष्ट स्वामित्व।</td>
              <td><em>"I developed a Java application."</em> <br> (मैंने एक जावा एप्लिकेशन बनाई।)</td>
            </tr>
            <tr>
              <td><strong>Passive (इंटरव्यू में न बोलें)</strong></td>
              <td>कमज़ोर, घुमावदार और कम प्रभावशाली।</td>
              <td><em>"A Java application was developed by me."</em> <br> (एक जावा एप्लिकेशन मेरे द्वारा बनाई गई।)</td>
            </tr>
          </tbody>
        </table>
      `,
      quiz: {
        question: "इनमें से कौन सा वाक्य इंटरव्यूअर के सामने आपका पूर्ण आत्मविश्वास और काम की जिम्मेदारी को दर्शाता है?",
        options: [
          "A. The code was tested by me last evening. (पैसिव)",
          "B. I tested the code last evening. (एक्टिव)",
          "C. Code testing was done by me.",
          "D. Last evening code was tested by my hands."
        ],
        answer: 1,
        explanation: "बिल्कुल सही! 'I tested the code' एक्टिव वॉइस है, जो सीधा और स्पष्ट रूप से दर्शाता है कि काम आपने किया है।"
      },
      challenge: null
    },
    {
      id: "eng-interview",
      title: "5. Tell Me About Yourself!",
      subtitle: "Aapka Sabse Pehla Interview Question",
      analogy: {
        title: "First Impression",
        hindi: "चाहे आप बड़ी कंपनी में जाएं या छोटी कंपनी में, पहला सवाल हमेशा होता है: 'Tell me about yourself' (अपने बारे में बताएं)। इस सवाल से इंटरव्यूअर चेक करता है कि आप खुद को कैसे पेश करते हैं। अगर आपने इसका जवाब सॉलिड तैयार कर लिया, तो 50% डर वहीं खत्म!",
        english: "No matter where you go, the first question is always: 'Tell me about yourself'. This is where you make your first impression. Let's craft a perfect bilingual structure for you."
      },
      content: `
        <h3>एक बेहतरीन सेल्फ-इंट्रोडक्शन के 5 चरण (Steps):</h3>
        
        <div class="steps-flow">
          <div class="step-node">
            <strong>चरण 1: अभिवादन और धन्यवाद (Greeting & Thanks)</strong><br>
            <em>उदाहरण:</em> "Hello, Good morning/afternoon. Thank you for giving me this opportunity."
          </div>
          <div class="step-node">
            <strong>चरण 2: नाम और स्थान (Name & Place)</strong><br>
            <em>उदाहरण:</em> "My name is [Name] and I am from [City/State]."
          </div>
          <div class="step-node">
            <strong>चरण 3: शिक्षा की जानकारी (Education Details)</strong><br>
            <em>उदाहरण:</em> "I completed my graduation/schooling in [Stream/Subject] from [College/School]."
          </div>
          <div class="step-node">
            <strong>चरण 4: तकनीकी कौशल (Your Technical Skills)</strong><br>
            <em>उदाहरण:</em> "I have learned Java, HTML, CSS, and basic programming logic."
          </div>
          <div class="step-node">
            <strong>चरण 5: आत्मविश्वास से अंत करना (Closing)</strong><br>
            <em>उदाहरण:</em> "That is all about me. Thank you very much again."
          </div>
        </div>

        <p class="pro-tip">🌟 <strong>टिप:</strong> बहुत तेज़ बोलने की कोशिश न करें! आराम से और रुक-रुक कर बोलने से आपका आत्मविश्वास ज़्यादा झलकता है और गलतियाँ कम होती हैं।</p>
      `,
      quiz: {
        question: "इंटरव्यू की शुरुआत में ग्रीट (Greeting) करने का सबसे औपचारिक और सही तरीका क्या है?",
        options: [
          "A. Hey there, what's up interviewer! (अनौपचारिक)",
          "B. Hello sir/ma'am, good morning/afternoon. (औपचारिक)",
          "C. Yo! I am here for the job.",
          "D. सीधे शुरू कर देना: My name is..."
        ],
        answer: 1,
        explanation: "बिल्कुल सही! 'Hello sir/ma'am, good morning/afternoon' सम्मानजनक, औपचारिक और सबसे सही तरीका है।"
      },
      challenge: null
    }
  ],
  vocab: [
    { word: "Opportunity", meaning: "अवसर / मौका (Chance)", example: "This job is a great opportunity for me." },
    { word: "Foundation", meaning: "नींव / बुनियादी आधार (Base)", example: "I have a strong foundation in Java basics." },
    { word: "Resolve", meaning: "हल करना / सुलझाना (Solve)", example: "I like to resolve coding bugs." },
    { word: "Confident", meaning: "आत्मविश्वासी (Self-assured)", example: "She is confident about the interview." },
    { word: "Determine", meaning: "दृढ़ निश्चय करना (Decide firmly)", example: "I am determined to learn coding." },
    { word: "Implement", meaning: "लागू करना / अमल में लाना (Apply)", example: "I will implement this logic in my project." },
    { word: "Collaborate", meaning: "मिलकर काम करना (Work together)", example: "I like to collaborate with other developers." },
    { word: "Synergy", meaning: "मिली-जुली ताकत / तालमेल (Combined effort)", example: "Teamwork creates great corporate synergy." },
    { word: "Leverage", meaning: "फायदा उठाना (Advantage)", example: "I want to leverage my Java skills in this role." },
    { word: "Proactive", meaning: "पहले से सक्रिय रहना (Self-motivated)", example: "Being proactive helps in identifying bugs early." },
    { word: "Deliverable", meaning: "काम का नतीजा / सौंपने योग्य काम (Project output)", example: "We delivered all code deliverables on time." },
    { word: "Milestone", meaning: "सफर का अहम पड़ाव (Significant stage)", example: "Completing loops is a big milestone." }
  ],
  hrCoach: [
    {
      question: "Why should we hire you? (हम आपको क्यों नौकरी दें?)",
      explanation: "इसका जवाब देते वक्त आपको बताना है कि आपके पास जावा की अच्छी बुनियादी समझ (foundation) है, आप मेहनती हैं, और आप नई चीजें जल्दी सीख लेते हैं (quick learner)।",
      speechTemplate: "Sir/Ma'am, you should hire me because I have built a very strong foundation in Java programming and web basics. Although I am a fresher, I am highly determined and a quick learner. I can easily collaborate with the team and put my best effort to resolve technical problems."
    },
    {
      question: "What is your biggest weakness? (Aapki sabse badi kamzori kya hai?)",
      explanation: "कमजोरी बताते वक्त हमेशा ध्यान रखें कि उसके साथ उसे ठीक करने की कोशिश (improvement step) भी बताएं। इसे सकारात्मक कमजोरी (positive weakness) बोलते हैं।",
      speechTemplate: "My weakness is that sometimes I focus too much on small details, which takes extra time. However, I am now learning to manage my time better by setting milestones and prioritizing tasks."
    },
    {
      question: "Where do you see yourself in 5 years? (आप खुद को 5 साल बाद कहाँ देखते हैं?)",
      explanation: "इंटरव्यूअर चेक करता है कि क्या आप लंबे समय तक कंपनी में टिकेंगे। आपको कहना है कि आप एक एक्सपर्ट जावा डेवलपर बनना चाहते हैं और टीम का नेतृत्व करना चाहते हैं।",
      speechTemplate: "In 5 years, I see myself as a highly skilled Senior Java Developer. I want to gain deep technical expertise, lead programming projects, and become a key contributor to the company's growth."
    }
  ],
  emails: [
    {
      title: "1. Resume Sending Email (HR को रिज्यूमे भेजना)",
      subject: "Application for Junior Java Developer Role - [Your Name]",
      body: `Dear HR Team,

I hope you are doing well.

I am writing to express my interest in the Junior Java Developer position at your esteemed organization. I have recently built a solid foundation in Java programming, Object-Oriented concepts (OOPs), and basic web technologies.

I have attached my resume for your review. I would love the opportunity to discuss how my logic-building skills can contribute to your team.

Thank you for your time and consideration.

Best regards,
[Your Name]
[Your Phone Number]`
    },
    {
      title: "2. Post-Interview Thank You (इंटरव्यू के बाद धन्यवाद बोलना)",
      subject: "Thank You - Java Developer Interview - [Your Name]",
      body: `Dear Interviewer / HR Team,

Thank you very much for your time today. I truly enjoyed our conversation regarding the Junior Java Developer role and learning more about the team.

This discussion has made me even more excited about the opportunity to join your organization and leverage my Java skills. 

Please let me know if you need any additional details. Looking forward to your feedback.

Best regards,
[Your Name]
[Your Phone Number]`
    }
  ]
};
