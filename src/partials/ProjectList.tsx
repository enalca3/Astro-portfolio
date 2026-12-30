import { ColorTags, GradientText, Project, Section, Tags } from './Components';

const ProjectList = () => (
  <Section
    title={
      <>
        Proyectos <GradientText>recientes</GradientText>
      </>
    }
  >
    <div className="flex flex-col gap-6">
      <Project
        name="Arkanoid"
        description="Retro-game llamado Arkanoid. Es un juego original de Taito. Ejemplo de javascript-100-proyectos de Midudev."
        link="https://enalcadev.github.io/arkanoid/"
        img={{
          src: '/assets/images/arkanoid.webp',
          alt: 'Arkanoid',
        }}
        category={
          <>
            <Tags color={ColorTags.LIME}>HTML5</Tags>
          </>
        }
      />
      <Project
        name="Kilauea"
        description="Agencia de viajes enfocada en experiencias inolvidables, con destinos internacionales y formulario de contacto."
        link="https://kilauea.enalcadev.com/"
        img={{ src: '/assets/images/kilauea.webp', alt: 'Kilauea' }}
        category={
          <>
            <Tags color={ColorTags.VIOLET}>Astro.js</Tags>
            <Tags color={ColorTags.EMERALD}>Tailwind</Tags>
            <Tags color={ColorTags.ROSE}>TypeScript</Tags>
          </>
        }
      />
    </div>
  </Section>
);

export { ProjectList };
