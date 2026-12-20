# MahirConnect

Every admission season, thousands of students call the same numbers, ask the same questions, and wait. Mahir on Call changes that: an Urdu voice assistant built as an FYP for FAST-NUCES Peshawar that listens, understands, and responds instantly.

**Live demo:** [fast-pwr-mahir.vercel.app](https://fast-pwr-mahir.vercel.app), with Mahir built into a rebuild of the FAST-NUCES Peshawar campus website.

## Features

- Urdu voice input recognition
- Knowledge-based intelligent response generation
- Natural Urdu voice output
- Web-based conversational interface
- Automated testing and validation

## Campus website (`website/`)

The `website/` folder is an [Astro](https://astro.build) rebuild of the [FAST-NUCES Peshawar campus website](https://pwr.nu.edu.pk), with the Mahir chat widget on every page:

- Same design, photos and content as the original, rebuilt as a fast static site
- Responsive layout with an accessible mobile menu, carousels and image gallery
- SEO: structured data, sitemap, Open Graph tags and optimised images
- The Mahir chat widget (text and voice) and an [About page](https://fast-pwr-mahir.vercel.app/about/) for the project and team

> This website is an unofficial student project. It is not owned by, operated by or affiliated with FAST-NUCES or its Peshawar campus. It is owned by [Uzair Ahmad](https://uzairahmad.dev) and the Mahir on Call FYP team ([Arsalan Mateen](https://www.linkedin.com/in/arsalanmateen/), [Muhammad Sohaib](https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/)). For anything official, visit [pwr.nu.edu.pk](https://pwr.nu.edu.pk).

## Technologies

- Backend: Python, FastAPI, LangChain, ChromaDB
- Frontend: React, Vite, Tailwind CSS
- Website: Astro, React, Tailwind CSS, hosted on Vercel
- APIs: Whisper v3 large(STT), Coqui (TTS)
- Other: python-dotenv, httpx

## Contributors

- [Uzair Ahmad](https://uzairahmad.dev) (Team Lead) · [LinkedIn](https://www.linkedin.com/in/uzairtheahmad/)
- [Arsalan Mateen](https://www.linkedin.com/in/arsalanmateen/)
- [Muhammad Sohaib](https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/)

Supervised by Muhammad Umer Haroon, Lecturer, Department of Computer Science, FAST-NUCES Peshawar.

## License

This project is for educational purposes as part of FAST-NUCES Peshawar Campus FYP.
