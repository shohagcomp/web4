Shohag Computer Website — সহজে Edit করা যাবে

এখানে Admin Login, Admin Panel বা Firebase নেই।

ফোন নম্বর / ঠিকানা / Facebook:
1. index.html খুলুন।
2. নিচের দিকে Contact Details অংশ খুঁজুন।
3. ফোন নম্বর বদলালে href="tel:..." এবং <b id="phoneText">...</b> — দুই জায়গাতেই বদলাবেন।
4. ঠিকানা <b id="addressText">...</b> এর ভেতরে বদলান।
5. Facebook URL id="facebookLink" এর href-এ এবং facebookText-এ বদলান।

Welcome ব্যাকগ্রাউন্ড ছবি:
app.js খুলে backgroundPhotos তালিকার ছবির URL বদলান। প্রতি ৫ সেকেন্ডে ছবি নিজে নিজে বদলাবে।

সার্ভিস / পণ্য:
app.js-এর services এবং products তালিকায় title, description, image বদলান।
পণ্যের দাম দেখানোর কোনো ব্যবস্থা রাখা হয়নি।

গ্যালারি:
app.js-এর galleryPhotos তালিকায় ছবির URL বদলান।

GitHub Pages:
ZIP Extract করে index.html, style.css, app.js তিনটি ফাইল repository-এর root-এ Upload/Replace করুন, তারপর Commit changes দিন।
