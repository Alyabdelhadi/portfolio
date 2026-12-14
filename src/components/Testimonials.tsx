import { Reveal } from "./Reveal";

const quotes = [
  {
    name: "Ghaleb Kassab", role: "Founder, Gtonics", photo: "/img/t-kassab.webp", profile: "https://www.linkedin.com/in/gkassab/",
    text: "Ali combines technical expertise with a genuine passion for building software that solves real-world problems. He is committed, solution-oriented, and capable of handling complex development tasks with professionalism. His dedication and ability to understand business needs make him a developer I would confidently recommend.",
  },
  {
    name: "Mohamad Sherri", role: "Team Lead, Nascode", photo: "/img/t-sherri.webp", profile: "https://www.linkedin.com/in/mohamad-sherry-765617172/",
    text: "Ali is a dedicated and talented software developer who consistently demonstrates strong technical skills and a problem-solving mindset. He takes ownership of his work, approaches challenges with a positive attitude, and always strives to deliver high-quality solutions. His ability to adapt and collaborate makes him a valuable member of any development team.",
  },
  {
    name: "Mohamad Ramadan", role: "Senior Software Developer, Nascode", photo: "/img/t-ramadan.webp", profile: "https://www.linkedin.com/in/mohammad-ramadan-9a406019b/",
    text: "Working alongside Ali has been a great experience. He is a collaborative and dependable developer who brings a positive attitude and strong problem-solving skills to the team. Ali is always willing to share knowledge, support his colleagues, and tackle challenges together. His teamwork, commitment, and dedication make him a valuable team member.",
  },
];

export function Testimonials() {
  return (
    <section className="section voices" id="recommendations" aria-labelledby="voices-title">
      <div className="wrap">
        <Reveal as="h2" className="section__title" id="voices-title">What people I've worked with say</Reveal>
        <ul className="voices__grid">
          {quotes.map((q, i) => (
            <Reveal as="li" key={q.name} delay={i * 0.08}>
              <figure className="voice">
                <blockquote>“{q.text}”</blockquote>
                <figcaption>
                  <img src={q.photo} alt={q.name} width={56} height={56} loading="lazy" decoding="async" />
                  <span>
                    <a href={q.profile} target="_blank" rel="noopener">{q.name}</a>
                    <span className="mono voice__role">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
