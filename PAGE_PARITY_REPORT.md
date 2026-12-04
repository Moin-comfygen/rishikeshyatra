# Page parity report

Audited against the [original Sagar Tour & Travel website](https://www.rishikeshyatra.com/). Full indicates substantive published page content. Partial indicates a known source gap, summary or handoff to an original form. Placeholder reflects an offering without a dedicated published itinerary or detailed service terms.

97 routes passed browser checks for titles, internal links and no horizontal overflow at 360, 390, 768, 1024 and 1440 px. 0 failures in the recorded run. Tested the hero, Gallery, enquiry prefill, itinerary and legacy redirect.

External-link smoke check returned HTTP 200 for 31 URLs. The Google Maps reviews endpoint rate-limited the automated check (HTTP 429). The URL uses the place identifier from the legacy review link.

## Mobile Lighthouse baseline before client-review addendum

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home | 95 | 93 | 100 | 100 |
| Package | 100 | 97 | 100 | 100 |

## Page-by-page review

| New page | Old URL | Content parity | Images parity | Issues fixed | Open questions |
| --- | --- | --- | --- | --- | --- |
| [Rishikesh Yatra ](https://rishikeshyatra.vercel.app/) | [index.php](https://www.rishikeshyatra.com/index.php) | Partial | Original site images where applicable | Preserved video hero; original listings, company badges, reviews and enquiry | None recorded |
| [About Sagar Tour & Travel ](https://rishikeshyatra.vercel.app/about) | [about.php](https://www.rishikeshyatra.com/about.php) | Partial | Original site images where applicable | Company story, mission, founder, agent list, 12 services and seven credentials | Founder message approval and certificate validity |
| [Our Journey ](https://rishikeshyatra.vercel.app/our-journey) | Original navigation or supporting page | Partial | Original site images where applicable | Founded in 2001, undated service growth and present capabilities | Confirm additional milestone dates |
| [Travel Gallery ](https://rishikeshyatra.vercel.app/gallery) | [gallery.php](https://www.rishikeshyatra.com/gallery.php) | Partial | Original site images where applicable | Original photos, filters and keyboard/swipe viewer | Missing originals and captions |
| [Contact ](https://rishikeshyatra.vercel.app/contact) | [contact.php](https://www.rishikeshyatra.com/contact.php) | Partial | Original site images where applicable | Original contacts, enquiry, payment and map | Business hours and email discrepancy |
| [Plan My Trip ](https://rishikeshyatra.vercel.app/plan-my-trip) | [book.php](https://www.rishikeshyatra.com/book.php) | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Browse Packages ](https://rishikeshyatra.vercel.app/packages) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Pilgrimage Packages ](https://rishikeshyatra.vercel.app/pilgrimage) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Char Dham Yatra ](https://rishikeshyatra.vercel.app/pilgrimage/char-dham) | [chardham-yatra.php](https://www.rishikeshyatra.com/chardham-yatra.php) | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Do Dham Yatra ](https://rishikeshyatra.vercel.app/pilgrimage/do-dham) | Original navigation or supporting page | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Ek Dham Yatra ](https://rishikeshyatra.vercel.app/pilgrimage/ek-dham) | Original navigation or supporting page | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [About the Char Dham Temples ](https://rishikeshyatra.vercel.app/pilgrimage/char-dham-temples) | [about-chardham-yatra.php](https://www.rishikeshyatra.com/about-chardham-yatra.php) | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Destinations ](https://rishikeshyatra.vercel.app/destinations) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Uttarakhand ](https://rishikeshyatra.vercel.app/destinations/uttarakhand) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Varanasi & Ayodhya ](https://rishikeshyatra.vercel.app/destinations/varanasi) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Rajasthan & Agra ](https://rishikeshyatra.vercel.app/destinations/rajasthan-agra) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Mathura & Vrindavan ](https://rishikeshyatra.vercel.app/destinations/mathura-vrindavan) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Retreats ](https://rishikeshyatra.vercel.app/retreats) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Adventure Tours ](https://rishikeshyatra.vercel.app/adventure) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Cab & Coach ](https://rishikeshyatra.vercel.app/travel-services/cab-and-coach) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Travel Services ](https://rishikeshyatra.vercel.app/travel-services) | Original navigation or supporting page | Partial | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Privacy Policy ](https://rishikeshyatra.vercel.app/privacy-policy) | [privacy-policy.php](https://www.rishikeshyatra.com/privacy-policy.php) | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Terms and Conditions ](https://rishikeshyatra.vercel.app/terms-and-conditions) | [terms-and-conditions.php](https://www.rishikeshyatra.com/terms-and-conditions.php) | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Refund Policy ](https://rishikeshyatra.vercel.app/refund-policy) | [refund-policy.php](https://www.rishikeshyatra.com/refund-policy.php) | Full | Original site images where applicable | Clean route, navigation and original listings | None recorded |
| [Rishikesh to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/rishikesh-to-char-dham-yatra) | [char-dham-yatra-from-rishikesh.php](https://www.rishikeshyatra.com/char-dham-yatra-from-rishikesh.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Dehradun to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/dehradun-to-char-dham-yatra) | [char-dham-yatra-from-dehradun.php](https://www.rishikeshyatra.com/char-dham-yatra-from-dehradun.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Haridwar to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/haridwar-to-char-dham-yatra) | [char-dham-yatra-from-haridwar.php](https://www.rishikeshyatra.com/char-dham-yatra-from-haridwar.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Delhi to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/delhi-to-char-dham-yatra) | [char-dham-yatra-from-delhi.php](https://www.rishikeshyatra.com/char-dham-yatra-from-delhi.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Jaipur to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/jaipur-to-char-dham-yatra) | [Homepage listing](https://www.rishikeshyatra.com/) and [Contact](https://www.rishikeshyatra.com/contact.php) | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Bangalore to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/bangalore-to-char-dham-yatra) | [char-dham-yatra-from-bangalore.php](https://www.rishikeshyatra.com/char-dham-yatra-from-bangalore.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Mumbai to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/mumbai-to-char-dham-yatra) | [char-dham-yatra-from-mumbai.php](https://www.rishikeshyatra.com/char-dham-yatra-from-mumbai.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Hyderabad to Char Dham Yatra ](https://rishikeshyatra.vercel.app/tours/hyderabad-to-char-dham-yatra) | [char-dham-yatra-from-hyderabad.php](https://www.rishikeshyatra.com/char-dham-yatra-from-hyderabad.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Char Dham with Hemkund Sahib ](https://rishikeshyatra.vercel.app/tours/char-dham-with-hemkund-sahib) | [char-dham-yatra-with-hemkund-shaib.php](https://www.rishikeshyatra.com/char-dham-yatra-with-hemkund-shaib.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Kedarnath & Badrinath Yatra ](https://rishikeshyatra.vercel.app/tours/kedarnath-badrinath-yatra) | [kedarnath-dham-badrinath-dham-yatra.php](https://www.rishikeshyatra.com/kedarnath-dham-badrinath-dham-yatra.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Yamunotri & Gangotri Yatra ](https://rishikeshyatra.vercel.app/tours/yamunotri-gangotri-yatra) | [yamunotri-dham-gangotri-dham-yatra.php](https://www.rishikeshyatra.com/yamunotri-dham-gangotri-dham-yatra.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Gangotri & Badrinath Yatra ](https://rishikeshyatra.vercel.app/tours/gangotri-badrinath-yatra) | [gangotri-dham-badrinath-dham-yatra.php](https://www.rishikeshyatra.com/gangotri-dham-badrinath-dham-yatra.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Kedarnath & Badrinath by helicopter Yatra ](https://rishikeshyatra.vercel.app/tours/kedarnath-badrinath-by-helicopter-yatra) | [kedarnath-dham-badrinath-dham-yatra-by-helicopter.php](https://www.rishikeshyatra.com/kedarnath-dham-badrinath-dham-yatra-by-helicopter.php) | Full | Original listing and package photos | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Kedarnath Yatra ](https://rishikeshyatra.vercel.app/tours/kedarnath-yatra) | [kedarnath-dham-yatra.php](https://www.rishikeshyatra.com/kedarnath-dham-yatra.php) | Full | Original listing or related image | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Badrinath Yatra ](https://rishikeshyatra.vercel.app/tours/badrinath-yatra) | [badrinath-dham-yatra.php](https://www.rishikeshyatra.com/badrinath-dham-yatra.php) | Full | Original listing or related image | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Yamunotri Yatra ](https://rishikeshyatra.vercel.app/tours/yamunotri-yatra) | [yamunotri-dham-yatra.php](https://www.rishikeshyatra.com/yamunotri-dham-yatra.php) | Full | Original listing or related image | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Gangotri Yatra ](https://rishikeshyatra.vercel.app/tours/gangotri-yatra) | [gangotri-dham-yatra.php](https://www.rishikeshyatra.com/gangotri-dham-yatra.php) | Full | Original listing or related image | Published itinerary, notes and details | Confirm missing seasonal or inclusion details |
| [Dehradun ](https://rishikeshyatra.vercel.app/tours/dehradun) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Mussoorie ](https://rishikeshyatra.vercel.app/tours/mussoorie) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Haridwar ](https://rishikeshyatra.vercel.app/tours/haridwar) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Rishikesh ](https://rishikeshyatra.vercel.app/tours/rishikesh) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Jim Corbett ](https://rishikeshyatra.vercel.app/tours/jim-corbett) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Nainital ](https://rishikeshyatra.vercel.app/tours/nainital) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Chopta ](https://rishikeshyatra.vercel.app/tours/chopta) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Auli ](https://rishikeshyatra.vercel.app/tours/auli) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi Darshan ](https://rishikeshyatra.vercel.app/tours/kashi-darshan) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi / Prayag Yatra ](https://rishikeshyatra.vercel.app/tours/kashi-prayag-yatra) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi Dwadash Jyotirling ](https://rishikeshyatra.vercel.app/tours/kashi-dwadash-jyotirling) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi Gaya Prayag ](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi Gaya Prayag Chitrakoot ](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag-chitrakoot) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Ayodhya Yatra ](https://rishikeshyatra.vercel.app/tours/ayodhya-yatra) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Kashi Gaya Prayag Ayodhya ](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag-ayodhya) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Delhi – Agra – Jaipur ](https://rishikeshyatra.vercel.app/tours/delhi-agra-jaipur) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Pushkar – Jaipur – Agra ](https://rishikeshyatra.vercel.app/tours/pushkar-jaipur-agra) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Colorful Rajasthan ](https://rishikeshyatra.vercel.app/tours/colorful-rajasthan) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Jaipur – Udaipur – Jodhpur ](https://rishikeshyatra.vercel.app/tours/jaipur-udaipur-jodhpur) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Jaipur – Jodhpur – Jaisalmer ](https://rishikeshyatra.vercel.app/tours/jaipur-jodhpur-jaisalmer) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Mathura Vrindavan Agra ](https://rishikeshyatra.vercel.app/tours/mathura-vrindavan-agra) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Mathura Vrindavan ](https://rishikeshyatra.vercel.app/tours/mathura-vrindavan) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Rishikesh Yoga Retreat ](https://rishikeshyatra.vercel.app/tours/rishikesh-yoga-retreat) | [rishikesh-yoga-retreat.php](https://www.rishikeshyatra.com/rishikesh-yoga-retreat.php) | Full | Original listing and package photos | Published itinerary, notes and details | None recorded |
| [Rishikesh Spiritual Retreat ](https://rishikeshyatra.vercel.app/tours/rishikesh-spiritual-retreat) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Gangotri Retreat ](https://rishikeshyatra.vercel.app/tours/gangotri-retreat) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Varanasi Retreat ](https://rishikeshyatra.vercel.app/tours/varanasi-retreat) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Gangotri Gaumukh Tapovan Trek ](https://rishikeshyatra.vercel.app/tours/gangotri-gaumukh-tapovan-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Gangotri Gaumukh Trek ](https://rishikeshyatra.vercel.app/tours/gangotri-gaumukh-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Panch Kedar Trek ](https://rishikeshyatra.vercel.app/tours/panch-kedar-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Valley of Flowers & Hemkund Sahib ](https://rishikeshyatra.vercel.app/tours/valley-of-flowers-hemkund-sahib) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Chopta Chandrashila Deoria Tal Trek ](https://rishikeshyatra.vercel.app/tours/chopta-chandrashila-deoria-tal-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Dayara Bugyal Trek ](https://rishikeshyatra.vercel.app/tours/dayara-bugyal-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Nag Tibba Trek ](https://rishikeshyatra.vercel.app/tours/nag-tibba-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Har Ki Dun Trek ](https://rishikeshyatra.vercel.app/tours/har-ki-dun-trek) | Original navigation or supporting page | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [River Rafting in Rishikesh ](https://rishikeshyatra.vercel.app/tours/river-rafting-in-rishikesh) | [rafting-packages.php](https://www.rishikeshyatra.com/rafting-packages.php) | Full | Original listing and package photos | Published itinerary, notes and details | None recorded |
| [Camping – 1 night / 2 days ](https://rishikeshyatra.vercel.app/tours/camping-1-night-2-days) | [camping-1night-2days.php](https://www.rishikeshyatra.com/camping-1night-2days.php) | Full | Original listing and package photos | Published itinerary, notes and details | None recorded |
| [Camping – 2 nights / 3 days ](https://rishikeshyatra.vercel.app/tours/camping-2-nights-3-days) | [camping-2night-3days.php](https://www.rishikeshyatra.com/camping-2night-3days.php) | Full | Original listing and package photos | Published itinerary, notes and details | None recorded |
| [Rafting & Camping – 2 nights / 3 days ](https://rishikeshyatra.vercel.app/tours/rafting-camping-2-nights-3-days) | [camping-2night-3days.php](https://www.rishikeshyatra.com/camping-2night-3days.php) | Full | Original listing and package photos | Published itinerary, notes and details | None recorded |
| [Swift Dzire ](https://rishikeshyatra.vercel.app/tours/swift-dzire) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Tata Zest ](https://rishikeshyatra.vercel.app/tours/tata-zest) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Honda Amaze ](https://rishikeshyatra.vercel.app/tours/honda-amaze) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Toyota Etios ](https://rishikeshyatra.vercel.app/tours/toyota-etios) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Innova ](https://rishikeshyatra.vercel.app/tours/innova) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Innova Crysta ](https://rishikeshyatra.vercel.app/tours/innova-crysta) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Maruti Suzuki Ertiga ](https://rishikeshyatra.vercel.app/tours/maruti-suzuki-ertiga) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Mahindra Bolero ](https://rishikeshyatra.vercel.app/tours/mahindra-bolero) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Force Tempo Traveller ](https://rishikeshyatra.vercel.app/tours/force-tempo-traveller) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Deluxe Coach – 21 seats ](https://rishikeshyatra.vercel.app/tours/deluxe-coach-21-seats) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Deluxe Coach – 27 seats ](https://rishikeshyatra.vercel.app/tours/deluxe-coach-27-seats) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Deluxe Coach – 45 seats ](https://rishikeshyatra.vercel.app/tours/deluxe-coach-45-seats) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Volvo Coach – 45 seats ](https://rishikeshyatra.vercel.app/tours/volvo-coach-45-seats) | [car-rental.php](https://www.rishikeshyatra.com/car-rental.php) | Partial | Original listing or related image | Vehicle information and rental overview | None recorded |
| [Train Ticket ](https://rishikeshyatra.vercel.app/tours/train-ticket) | [train-booking.php](https://www.rishikeshyatra.com/train-booking.php) | Partial | Original listing or related image | Original ticketing form linked; local enquiry added | Ticket issuance uses the original form |
| [Bus Ticket ](https://rishikeshyatra.vercel.app/tours/bus-ticket) | [bus-booking.php](https://www.rishikeshyatra.com/bus-booking.php) | Partial | Original listing or related image | Original ticketing form linked; local enquiry added | Ticket issuance uses the original form |
| [Air Ticket ](https://rishikeshyatra.vercel.app/tours/air-ticket) | [booking.php](https://www.rishikeshyatra.com/booking.php) | Partial | Original listing or related image | Original ticketing form linked; local enquiry added | Ticket issuance uses the original form |
| [Hotel Booking Assistance ](https://rishikeshyatra.vercel.app/tours/hotel-booking-assistance) | [About services](https://www.rishikeshyatra.com/about.php) | Placeholder | Placeholder; original hotel image unavailable | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |
| [Customised Tour Packages ](https://rishikeshyatra.vercel.app/tours/customised-tour-packages) | [About services](https://www.rishikeshyatra.com/about.php) | Placeholder | Original listing or related image | Existing offering retained with an enquiry path | Confirm unpublished itinerary, inclusions or service terms |

Legacy redirects work on the Vercel domain. Redirecting URLs hosted on the original domain requires control of that host.


## Client review addendum

The table below records fresh browser checks for the revised build, including shared navigation labels against visible H1s and document titles, layout at 360, 390, 768, 1024 and 1440 px, equal desktop footer columns, duplicate photo checks across visible card components, internal link destinations and required external link attributes. The four destination regions and the six catalogue hubs have introductions, highlights, bookable listings, FAQs, galleries and enquiry calls to action. Individual routes retain original itinerary details when available.

| Route | Navigation / H1 / title | Card images | Content depth | Alignment and responsive layout | Links |
| --- | --- | --- | --- | --- | --- |
| [Follow the Ganga. Find your journey.](https://rishikeshyatra.vercel.app/) | Pass | 43 photos; 5 placeholders | 10 content sections | Pass | Pass |
| [About](https://rishikeshyatra.vercel.app/about) | Pass | 0 photos; 0 placeholders | 4 content sections | Pass | Pass |
| [Our Journey](https://rishikeshyatra.vercel.app/our-journey) | Pass | 0 photos; 0 placeholders | 1 content sections | Pass | Pass |
| [Gallery](https://rishikeshyatra.vercel.app/gallery) | Pass | 114 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Contact](https://rishikeshyatra.vercel.app/contact) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Plan my trip](https://rishikeshyatra.vercel.app/plan-my-trip) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Browse packages](https://rishikeshyatra.vercel.app/packages) | Pass | 50 photos; 23 placeholders | 13 content sections | Pass | Pass |
| [Pilgrimage](https://rishikeshyatra.vercel.app/pilgrimage) | Pass | 18 photos; 0 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Char Dham Yatra](https://rishikeshyatra.vercel.app/pilgrimage/char-dham) | Pass | 9 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Do Dham Yatra](https://rishikeshyatra.vercel.app/pilgrimage/do-dham) | Pass | 4 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Ek Dham Yatra](https://rishikeshyatra.vercel.app/pilgrimage/ek-dham) | Pass | 4 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [About the Char Dham Temples](https://rishikeshyatra.vercel.app/pilgrimage/char-dham-temples) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Destinations](https://rishikeshyatra.vercel.app/destinations) | Pass | 6 photos; 18 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Uttarakhand](https://rishikeshyatra.vercel.app/destinations/uttarakhand) | Pass | 3 photos; 6 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Varanasi & Ayodhya](https://rishikeshyatra.vercel.app/destinations/varanasi) | Pass | 2 photos; 6 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Rajasthan & Agra](https://rishikeshyatra.vercel.app/destinations/rajasthan-agra) | Pass | 4 photos; 3 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Mathura & Vrindavan](https://rishikeshyatra.vercel.app/destinations/mathura-vrindavan) | Pass | 0 photos; 2 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Retreats](https://rishikeshyatra.vercel.app/retreats) | Pass | 5 photos; 0 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Adventure](https://rishikeshyatra.vercel.app/adventure) | Pass | 9 photos; 4 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Cab & Coach](https://rishikeshyatra.vercel.app/travel-services/cab-and-coach) | Pass | 14 photos; 0 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Travel Services](https://rishikeshyatra.vercel.app/travel-services) | Pass | 4 photos; 1 placeholders | Landing page with highlights, listings, FAQs, photos or flagged gaps, and enquiry | Pass | Pass |
| [Privacy Policy](https://rishikeshyatra.vercel.app/privacy-policy) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Terms and Conditions](https://rishikeshyatra.vercel.app/terms-and-conditions) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Refund Policy](https://rishikeshyatra.vercel.app/refund-policy) | Pass | 0 photos; 0 placeholders | 0 content sections | Pass | Pass |
| [Rishikesh to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/rishikesh-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Dehradun to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/dehradun-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Haridwar to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/haridwar-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Delhi to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/delhi-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Jaipur to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/jaipur-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Bangalore to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/bangalore-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Mumbai to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/mumbai-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Hyderabad to Char Dham Yatra](https://rishikeshyatra.vercel.app/tours/hyderabad-to-char-dham-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Char Dham with Hemkund Sahib](https://rishikeshyatra.vercel.app/tours/char-dham-with-hemkund-sahib) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Kedarnath & Badrinath Yatra](https://rishikeshyatra.vercel.app/tours/kedarnath-badrinath-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Yamunotri & Gangotri Yatra](https://rishikeshyatra.vercel.app/tours/yamunotri-gangotri-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Gangotri & Badrinath Yatra](https://rishikeshyatra.vercel.app/tours/gangotri-badrinath-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Kedarnath & Badrinath by helicopter Yatra](https://rishikeshyatra.vercel.app/tours/kedarnath-badrinath-by-helicopter-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Kedarnath Yatra](https://rishikeshyatra.vercel.app/tours/kedarnath-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Badrinath Yatra](https://rishikeshyatra.vercel.app/tours/badrinath-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Yamunotri Yatra](https://rishikeshyatra.vercel.app/tours/yamunotri-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Gangotri Yatra](https://rishikeshyatra.vercel.app/tours/gangotri-yatra) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Dehradun](https://rishikeshyatra.vercel.app/tours/dehradun) | Pass | 2 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Mussoorie](https://rishikeshyatra.vercel.app/tours/mussoorie) | Pass | 2 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Haridwar](https://rishikeshyatra.vercel.app/tours/haridwar) | Pass | 1 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Rishikesh](https://rishikeshyatra.vercel.app/tours/rishikesh) | Pass | 1 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Jim Corbett](https://rishikeshyatra.vercel.app/tours/jim-corbett) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Nainital](https://rishikeshyatra.vercel.app/tours/nainital) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Chopta](https://rishikeshyatra.vercel.app/tours/chopta) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Auli](https://rishikeshyatra.vercel.app/tours/auli) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi Darshan](https://rishikeshyatra.vercel.app/tours/kashi-darshan) | Pass | 1 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi / Prayag Yatra](https://rishikeshyatra.vercel.app/tours/kashi-prayag-yatra) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi Dwadash Jyotirling](https://rishikeshyatra.vercel.app/tours/kashi-dwadash-jyotirling) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi Gaya Prayag](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi Gaya Prayag Chitrakoot](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag-chitrakoot) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Ayodhya Yatra](https://rishikeshyatra.vercel.app/tours/ayodhya-yatra) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Kashi Gaya Prayag Ayodhya](https://rishikeshyatra.vercel.app/tours/kashi-gaya-prayag-ayodhya) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Delhi – Agra – Jaipur](https://rishikeshyatra.vercel.app/tours/delhi-agra-jaipur) | Pass | 1 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Pushkar – Jaipur – Agra](https://rishikeshyatra.vercel.app/tours/pushkar-jaipur-agra) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Colorful Rajasthan](https://rishikeshyatra.vercel.app/tours/colorful-rajasthan) | Pass | 1 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Jaipur – Udaipur – Jodhpur](https://rishikeshyatra.vercel.app/tours/jaipur-udaipur-jodhpur) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Jaipur – Jodhpur – Jaisalmer](https://rishikeshyatra.vercel.app/tours/jaipur-jodhpur-jaisalmer) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Mathura Vrindavan Agra](https://rishikeshyatra.vercel.app/tours/mathura-vrindavan-agra) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Mathura Vrindavan](https://rishikeshyatra.vercel.app/tours/mathura-vrindavan) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Rishikesh Yoga Retreat](https://rishikeshyatra.vercel.app/tours/rishikesh-yoga-retreat) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Rishikesh Spiritual Retreat](https://rishikeshyatra.vercel.app/tours/rishikesh-spiritual-retreat) | Pass | 3 photos; 0 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Gangotri Retreat](https://rishikeshyatra.vercel.app/tours/gangotri-retreat) | Pass | 3 photos; 0 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Varanasi Retreat](https://rishikeshyatra.vercel.app/tours/varanasi-retreat) | Pass | 3 photos; 0 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Gangotri Gaumukh Tapovan Trek](https://rishikeshyatra.vercel.app/tours/gangotri-gaumukh-tapovan-trek) | Pass | 3 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Gangotri Gaumukh Trek](https://rishikeshyatra.vercel.app/tours/gangotri-gaumukh-trek) | Pass | 2 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Panch Kedar Trek](https://rishikeshyatra.vercel.app/tours/panch-kedar-trek) | Pass | 2 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Valley of Flowers & Hemkund Sahib](https://rishikeshyatra.vercel.app/tours/valley-of-flowers-hemkund-sahib) | Pass | 2 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Chopta Chandrashila Deoria Tal Trek](https://rishikeshyatra.vercel.app/tours/chopta-chandrashila-deoria-tal-trek) | Pass | 2 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Dayara Bugyal Trek](https://rishikeshyatra.vercel.app/tours/dayara-bugyal-trek) | Pass | 2 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Nag Tibba Trek](https://rishikeshyatra.vercel.app/tours/nag-tibba-trek) | Pass | 2 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Har Ki Dun Trek](https://rishikeshyatra.vercel.app/tours/har-ki-dun-trek) | Pass | 2 photos; 2 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [River Rafting in Rishikesh](https://rishikeshyatra.vercel.app/tours/river-rafting-in-rishikesh) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Camping – 1 night / 2 days](https://rishikeshyatra.vercel.app/tours/camping-1-night-2-days) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Camping – 2 nights / 3 days](https://rishikeshyatra.vercel.app/tours/camping-2-nights-3-days) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Rafting & Camping – 2 nights / 3 days](https://rishikeshyatra.vercel.app/tours/rafting-camping-2-nights-3-days) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Swift Dzire](https://rishikeshyatra.vercel.app/tours/swift-dzire) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Tata Zest](https://rishikeshyatra.vercel.app/tours/tata-zest) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Honda Amaze](https://rishikeshyatra.vercel.app/tours/honda-amaze) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Toyota Etios](https://rishikeshyatra.vercel.app/tours/toyota-etios) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Innova](https://rishikeshyatra.vercel.app/tours/innova) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Innova Crysta](https://rishikeshyatra.vercel.app/tours/innova-crysta) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Maruti Suzuki Ertiga](https://rishikeshyatra.vercel.app/tours/maruti-suzuki-ertiga) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Mahindra Bolero](https://rishikeshyatra.vercel.app/tours/mahindra-bolero) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Force Tempo Traveller](https://rishikeshyatra.vercel.app/tours/force-tempo-traveller) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Deluxe Coach – 21 seats](https://rishikeshyatra.vercel.app/tours/deluxe-coach-21-seats) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Deluxe Coach – 27 seats](https://rishikeshyatra.vercel.app/tours/deluxe-coach-27-seats) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Deluxe Coach – 45 seats](https://rishikeshyatra.vercel.app/tours/deluxe-coach-45-seats) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Volvo Coach – 45 seats](https://rishikeshyatra.vercel.app/tours/volvo-coach-45-seats) | Pass | 3 photos; 0 placeholders | Published details or booking handoff | Pass | Pass |
| [Train Ticket](https://rishikeshyatra.vercel.app/tours/train-ticket) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Bus Ticket](https://rishikeshyatra.vercel.app/tours/bus-ticket) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Air Ticket](https://rishikeshyatra.vercel.app/tours/air-ticket) | Pass | 2 photos; 1 placeholders | Published details or booking handoff | Pass | Pass |
| [Hotel Booking Assistance](https://rishikeshyatra.vercel.app/tours/hotel-booking-assistance) | Pass | 3 photos; 1 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |
| [Customised Tour Packages](https://rishikeshyatra.vercel.app/tours/customised-tour-packages) | Pass | 1 photos; 3 placeholders | Listing and enquiry; unpublished details flagged | Pass | Pass |

This check validates the URLs rendered by the site. Third-party booking and payment transactions were not submitted.


## Latest client changes

The header now shows Home, Pilgrimage, Destinations, Retreats and Adventure, plus Plan my trip. Other pages are accessible from the footer and contextual links. Home is the requested navigation label for the homepage; the video headline remains in place.

The three service pages now use distinct photographs, documented in the [image manifest](IMAGE_MANIFEST.md). The homepage enquiry uses the existing trip enquiry and WhatsApp handoff in a timed dialog. The homepage still includes package search.


## Orange and white site update

The refreshed header groups ticketing, transport, hotel booking and customised tours in one dropdown. The original five reviews appear in a single swipe- and keyboard-operable slider. All 73 individual tour pages have an image. Some trek illustrations depict representative Himalayan scenery, as marked on the relevant detail pages. Photographer links, dimensions and the founder portrait’s provenance are in the [image manifest](IMAGE_MANIFEST.md).

The final browser scan passed on all 97 routes at 360, 390, 768, 1024 and 1440 px. It checked document titles, page overflow, duplicate card image URLs and package hero assignments. The Services dropdown, review slider controls and AI-retouched founder portrait were also exercised in Chromium.

## Logo and service photography refresh

All 97 routes passed the logo, image and responsive-layout checks at 360, 390, 768, 1024 and 1440 px. All 73 tour images loaded in the browser and matched their catalogue assignments. Fleet images maintained contained framing. The [image manifest](IMAGE_MANIFEST.md) gives each image decision, source, and its before-and-after dimensions.
