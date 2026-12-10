import { MyHeading, MyText, MyTitle, Code } from '@/documentation/components'
import { BoxLearningPath } from '@/index'
import { Box } from '@chakra-ui/react'

export const ViewBoxLearningPath = (): JSX.Element => {
  return (
    <>
      <MyHeading>BoxLearningPath</MyHeading>
      <MyText>
        Componente diseñado para mostrar información de rutas de aprendizaje, aún no ha sido
        implementado con data real por lo que puede que sea modificado.
      </MyText>
      <Code text={`import { BoxLearningPath } from '@eclass/ui-kit'`} />

      <MyTitle>Props</MyTitle>
      <Code
        text={`
  headerImage: string // Imagen de cabecera de la caja
  title: string // Título de la ruta de aprendizaje
  coursesCount: number // Cantidad de cursos de la ruta
  progress?: number // Porcentaje de avance (0-100)
  start: // Curso de inicio o con última actividad
    { 
      level: string // Nivel del curso
      courseTitle: string // Nombre del curso
      courseHref: string // Link del curso
      thumbnail: string // Imagen del curso
      thumbnailAlt?: string // Texto alternativo de la imagen del curso
    }
  buttonLabel: string // Texto del botón. Por defecto: "Ver ruta de aprendizaje"
  pathHref: string // href para navegar a vista de ruta
  hasFinished?: boolean // Indica si la ruta ha sido completada
  `}
      />

      <MyTitle>Caja básica</MyTitle>
      <MyText>Solo con los props obligatorios.</MyText>

      <Box p="24px 0" w="320px">
        <BoxLearningPath
          headerImage="https://cdn.eclass.com/img/cursos/default2.png"
          title="Gestión de la Sustentabilidad en Organizaciones"
          coursesCount={10}
          start={{
            level: 'Nivel 1',
            courseTitle: 'Curso introducción a la sustentabilidad',
            courseHref: 'https://www.eclass.com/cursos/introduccion-a-la-sustentabilidad',
            thumbnail: 'https://cdn.eclass.com/img/cursos/default2.png',
            thumbnailAlt: 'Curso introducción a la sustentabilidad',
          }}
          buttonLabel="Ver ruta de aprendizaje"
          pathHref="https://www.portal.com/ruta-de-aprendizaje-1"
        />
      </Box>

      <Code
        text={`<LearningPathBox
        headerImage="https://cdn.eclass.com/img/cursos/default2.png"
        title="Gestión de la Sustentabilidad en Organizaciones"
        coursesCount={10}
        start={{
          level: '1',
          courseTitle: 'Curso introducción a la sustentabilidad',
          courseHref: 'https://www.eclass.com/cursos/introduccion-a-la-sustentabilidad',
          thumbnail: 'https://cdn.eclass.com/img/cursos/default2.png',
          thumbnailAlt: 'Curso introducción a la sustentabilidad',
        }}
        buttonLabel="Ver ruta de aprendizaje"
        pathHref='https://www.portal.com/ruta-de-aprendizaje-1'
          />`}
      />

      <MyTitle>Variaciones</MyTitle>
      <MyText>Con progreso, ruta completa y ruta finalizada pero sin terminar.</MyText>

      <Box p="24px 0" w="100%" display="flex" gap="24px">
        <BoxLearningPath
          headerImage="https://cdn.eclass.com/img/cursos/default2.png"
          title="Gestión de la Sustentabilidad en Organizaciones"
          coursesCount={10}
          progress={60}
          start={{
            level: 'Nivel 1',
            courseTitle: 'Curso introducción a la sustentabilidad',
            courseHref: 'https://www.eclass.com/cursos/introduccion-a-la-sustentabilidad',
            thumbnail: 'https://cdn.eclass.com/img/cursos/default2.png',
            thumbnailAlt: 'Curso introducción a la sustentabilidad',
          }}
          buttonLabel="Ver ruta de aprendizaje"
          pathHref="https://www.portal.com/ruta-de-aprendizaje-1"
        />
        <BoxLearningPath
          headerImage="https://cdn.eclass.com/img/cursos/default2.png"
          title="Gestión de la Sustentabilidad en Organizaciones"
          coursesCount={10}
          progress={100}
          start={{
            level: 'Nivel 1',
            courseTitle: 'Curso introducción a la sustentabilidad',
            courseHref: 'https://www.eclass.com/cursos/introduccion-a-la-sustentabilidad',
            thumbnail: 'https://cdn.eclass.com/img/cursos/default2.png',
            thumbnailAlt: 'Curso introducción a la sustentabilidad',
          }}
          buttonLabel="Ver ruta de aprendizaje"
          pathHref="https://www.portal.com/ruta-de-aprendizaje-1"
        />
        <BoxLearningPath
          headerImage="https://cdn.eclass.com/img/cursos/default2.png"
          title="Gestión de la Sustentabilidad en Organizaciones"
          coursesCount={10}
          progress={20}
          start={{
            level: 'Nivel 1',
            courseTitle: 'Curso introducción a la sustentabilidad',
            courseHref: 'https://www.eclass.com/cursos/introduccion-a-la-sustentabilidad',
            thumbnail: 'https://cdn.eclass.com/img/cursos/default2.png',
            thumbnailAlt: 'Curso introducción a la sustentabilidad',
          }}
          buttonLabel="Ver ruta de aprendizaje"
          pathHref="https://www.portal.com/ruta-de-aprendizaje-1"
          hasFinished
        />
      </Box>

      <Code
        text={`// Caso 1:
progress={60}
            
// Caso 2:
progress={100}
            
// Caso 3:
progress={20}
hasFinished={true}`}
      />
    </>
  )
}

export default ViewBoxLearningPath
