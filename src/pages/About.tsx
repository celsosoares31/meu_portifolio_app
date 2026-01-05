import { Download, Award, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const skills = {
    Frontend: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'HTML5/CSS3'],
    Backend: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
    Tools: ['Git', 'Docker', 'VS Code', 'Figma', 'Jest', 'Webpack'],
    DevOps: ['AWS', 'Vercel', 'Netlify', 'CI/CD', 'Linux', 'Nginx'],
  };

  const experience = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2021 - Present',
      description: 'Leading development of enterprise web applications using React and Node.js. Mentoring junior developers and establishing best practices.',
    },
    {
      title: 'Full-Stack Developer',
      company: 'Digital Solutions Co.',
      period: '2019 - 2021',
      description: 'Built and maintained multiple client projects. Implemented responsive designs and optimized application performance.',
    },
    {
      title: 'Frontend Developer',
      company: 'Creative Web Studio',
      period: '2017 - 2019',
      description: 'Developed user-facing features and collaborated with designers to create engaging web experiences.',
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      year: '2017',
    },
  ];

  const certifications = [
    'AWS Certified Solutions Architect',
    'Google Professional Cloud Developer',
    'Meta Front-End Developer Professional Certificate',
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            About Me
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate full-stack web developer with over 6 years of experience building
            modern web applications. I specialize in creating scalable, performant solutions that
            deliver exceptional user experiences. My approach combines technical excellence with
            a deep understanding of user needs and business goals.
          </p>
        </div>

        <div className="flex justify-center mb-16">
          <button className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-emerald-600/30">
            <Download className="w-5 h-5" />
            <span>Download CV</span>
          </button>
        </div>

        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Skills</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Work Experience
            </h2>
          </div>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {job.title}
                    </h3>
                    <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                      {job.company}
                    </p>
                  </div>
                  <span className="text-slate-500 dark:text-slate-400 text-sm mt-2 sm:mt-0">
                    {job.period}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{job.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center space-x-3 mb-8">
            <GraduationCap className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Education & Certifications
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Education
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="mb-4 last:mb-0">
                  <p className="font-bold text-slate-900 dark:text-white">{edu.degree}</p>
                  <p className="text-emerald-600 dark:text-emerald-400">{edu.school}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{edu.year}</p>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Certifications
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-2 text-slate-600 dark:text-slate-300"
                  >
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
