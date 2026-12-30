import { Section } from './Components';

const getCurrentDuration = (startDate: Date) => {
  const now = new Date();
  let totalMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    now.getMonth() -
    startDate.getMonth();

  if (now.getDate() < startDate.getDate()) {
    totalMonths -= 1;
  }

  totalMonths = Math.max(totalMonths, 0);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [];

  if (years > 0) {
    duration.push(`${years} ${years === 1 ? 'año' : 'años'}`);
  }

  if (months > 0) {
    duration.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);
  }

  return duration.length > 0 ? duration.join(' y ') : 'Menos de un mes';
};

const experiences = [
  {
    company: 'FDS-DXC',
    role: 'Technical Lead / Team Lead',
    start: '16 de agosto de 2023',
    duration: getCurrentDuration(new Date(2023, 7, 16)),
    current: true,
  },
  {
    company: 'PRODEVELOP S.A.',
    role: 'Analista Desarrollador senior',
    start: 'Diciembre de 2022',
    duration: '5 meses',
  },
  {
    company: 'CAPGEMINI S.A.',
    role: 'Team Leader / Technical Lead',
    start: 'Noviembre de 2020',
    duration: '2 años y 2 meses',
  },
  {
    company: 'DATADEC S.A.',
    role: 'Developer / Scrum Master',
    start: 'Agosto de 2019',
    duration: '1 año y 4 meses',
  },
  {
    company: 'REINS S.L.',
    role: 'Desarrollador junior / senior',
    start: 'Octubre de 2014',
    duration: '4 años y 11 meses',
  },
  {
    company: 'JOBOSCAN PROJECTS',
    role: 'Prácticas y proyecto final de carrera',
    start: 'Febrero de 2012',
    duration: '1 año y 1 mes',
  },
];

const Experience = () => (
  <Section title="Experiencia profesional">
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-[5px] border-l-2 border-cyan-500 md:left-1/2"
      />
      <ol
        aria-label="Experiencia profesional, de la más reciente a la más antigua"
        className="relative space-y-2 pl-6 md:space-y-3 md:pl-0"
      >
        {experiences.map(
          ({ company, role, start, duration, current }, index) => (
            <li
              className="relative md:grid md:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)]"
              key={company}
            >
              <span
                aria-hidden="true"
                className="absolute -left-6 top-5 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-slate-900 md:static md:z-10 md:col-start-2 md:row-start-1 md:mt-5 md:justify-self-center"
              />
              <article
                className={`rounded-md bg-slate-800 px-5 py-4 ${
                  index % 2 === 0
                    ? 'md:col-start-1 md:row-start-1 md:text-right'
                    : 'md:col-start-3 md:row-start-1'
                }`}
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 ${
                    index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  <h2 className="text-base font-semibold">{company}</h2>
                  {current && (
                    <span className="rounded-full bg-cyan-900 px-2.5 py-0.5 text-xs text-cyan-200">
                      Actualidad
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-gray-300">{role}</p>
                <p className="mt-2 text-sm text-gray-400">
                  Desde {start} <span aria-hidden="true">·</span>{' '}
                  <span className="font-medium text-cyan-300">{duration}</span>
                </p>
              </article>
            </li>
          ),
        )}
      </ol>
    </div>
  </Section>
);

export { Experience };
