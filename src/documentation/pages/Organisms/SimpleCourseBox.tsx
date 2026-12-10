import { MyHeading, MyText, MyTitle, Code } from '@/documentation/components'
import { SimpleCourseBox } from '@/index'

export const ViewSimpleCourseBox = (): JSX.Element => {
  return (
    <>
      <MyHeading>SimpleCourseBox</MyHeading>
      <MyText>
        Componente que muestra información básica de curso en formato horizontal. Creada para listar
        prerrequisitos de cursos dentro de modal en CV. Dependiendo de la data que reciba, puede
        mostrar distinta información, y el comportamiento de link puede estar habilitado o
        deshabilitado.
      </MyText>
      <Code text={`import { SimpleCourseBox } from '@eclass/ui-kit'`} />

      <MyTitle>Props</MyTitle>
      <Code
        text={`
  alert?: // Indica texto y tipo de alerta
  {
  status: 'success' | 'error' | 'info' | 'warning' | 'answered' | 'pending' | 'omitted' | 'new'
  text: string
  }
  courseName: string // Nombre del curso
  finishDate?: string // Fecha de finalización del curso
  grade?: string // Nota final del curso
  href?: string // Link del curso 
  img: string // Imagen del curso
  icon?: string // Icono que indica el estado del curso
  isApproved?: boolean // Indica si el curso está aprobado
  isEnabled?: boolean // Indica si el curso está habilitado
  label?: string // Etiqueta del curso
  noBorder?: boolean // Indica si el curso tiene borde inferior
  p?: string // Padding que sobreescribe el padding por defecto del componente
  `}
      />

      <MyTitle>Caja básica</MyTitle>
      <MyText>Muestra solo imagen y nombre del curso. Al no recibir link, no es clickeable.</MyText>

      <SimpleCourseBox courseName={demoData.name} img={demoData.background} />

      <Code
        text={`<SimpleCourseBox
            courseName={data.name}
            img={data.background}
          />`}
      />

      <MyTitle>Caja con link</MyTitle>
      <MyText>
        Para que el click esté habilitado, debe recibir un href válido e isEnabled debe ser true.
      </MyText>

      <SimpleCourseBox
        courseName={demoData.name}
        img={demoData.background}
        href={demoData.action.href}
        isEnabled={demoData.action.enabled}
      />

      <Code
        text={`<SimpleCourseBox
  courseName={data.name}
  img={data.background}
  href={data.action.href}
  isEnabled={data.action.enabled} // Este prop es opcional, por defecto es verdadero.
/>`}
      />

      <MyTitle>Caja con información adicional</MyTitle>
      <MyText>
        Ejemplo de todos los datos que puede llegar a contener, incluyendo padding modificado.
      </MyText>

      <SimpleCourseBox
        alert={{
          status: 'error',
          text: 'Curso reprobado con nota 10.0',
        }}
        finishDate={demoData.dateStatus.end}
        courseName={demoData.name}
        img={demoData.background}
        icon={demoData.progress.icon}
        label={demoData.progress.label}
        href={demoData.action.href}
        grade={demoData.progress?.finalGrade}
        isApproved={demoData.isApproved}
        isEnabled={demoData.action.enabled}
        p="16px 24px 16px 0"
      />

      <Code
        text={`<SimpleCourseBox
  alert={{
    status: 'error',
    text: 'Curso reprobado con nota 10.0',
  }}
  finishDate={data.dateStatus.end}
  courseName={data.name}
  img={data.background}
  icon={data.progress.icon}
  label={data.progress.label}
  href={data.action.href}
  grade={data.progress?.finalGrade}
  isApproved={data.isApproved}
  isEnabled={data.action.enabled}
  p="16px 24px 16px 0"
/>`}
      />
    </>
  )
}

export default ViewSimpleCourseBox

const demoData = {
  id: '40152',
  name: '¿Cómo interactuar con clientes difíciles?',
  background: 'https://cdn.eclass.com/img/cursos/0/2023/10/mini_imagenIndex-1698341394.jpg',
  logo: '',
  logoAlt: 'Logo producto',
  status: {
    id: 7,
    name: 'QUALIFIED',
    detail: 'Ir a mi curso',
    style: '',
  },
  Profile: {
    id: 4,
    name: 'Alumno',
  },
  progress: {
    label: 'Curso reprobado con nota',
    icon: 'circularCheck',
    progress: '',
    isApproved: false,
    finalGrade: '10.0',
  },
  dateStatus: {
    hasDates: true,
    init: '',
    end: 'Finalizó 15 oct 2026',
    startDate: '2026-10-19T03:00:00.000Z',
    endDate: '2026-10-16T02:59:59.000Z',
  },
  information: [
    {
      icon: 'circularInformation',
      text: 'Información del curso',
      href: '/courses/40152-cmo-interactuar-con-clientes-difciles/',
    },
  ],
  action: {
    enabled: true,
    text: 'Ir a mi curso',
    hasIcon: false,
    href: 'http://localhost:3000/login?access_token=eyJhbGciOiJFUzUxMiIsInR5cCI6IkpXVCJ9.eyJwb3J0YWxJZCI6MTIwNSwic3ViIjo1MzQzMTQsInN1YmplY3QiOjUzNDMxNCwicGVyc29uSWQiOjUyNDExOSwiaWF0IjoxNzkyNDI5NTkxLCJleHAiOjE4Nzg4Mjk1OTF9.AWO-gPVNQFBpoUc010wrgWGJTIDqU7QQqrmzaFz3Z1Sm29AinmzVbBs8XUHsLQogrWLxiB3AmwQrsSiLKRUjc-NqAS0FA5dzoUTL_M6_9omf15dyL4Ig1ZPtKvMRqRSHUzCoI-YB2fAOV4K_S9WADD2rT1r6JYmVwvuAYndHijIAn-HE&next=/units/2375/17921571/40152',
    targetBlank: false,
  },
  labels: '',
  available: true,
  obligatory: false,
  Member: {
    id: '17921571',
    id_curso: '40152',
    fecha_inicio: '2026-10-19',
    fecha_fin: '2026-10-15',
    fecha_desac: '2027-10-15',
    fecha_completado: '2026-10-19 12:33:07',
    procesado: true,
    id_diploma: '0',
    id_perfil: '4',
    promedio_final: '10.0',
    aprobado: false,
    intensivo: false,
    started: true,
    finished: true,
    desactivated: false,
    hasFinanzeFreezed: false,
  },
  hasFinanzeFreezed: false,
  isSubscription: false,
  courseTypeId: '4',
  href: '/courses/40152-cmo-interactuar-con-clientes-difciles/43594',
  isApproved: false,
  courseBoxTypeId: '1',
}
