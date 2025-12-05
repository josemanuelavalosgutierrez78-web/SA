import { useState } from 'react';
import { ArrowLeft, BookOpen, BarChart3, Brain, TrendingUp, Volume2, ChevronRight } from 'lucide-react';
import { speak } from '@/lib/speech';

interface ClassesProps {
  onBack: () => void;
}

interface Lesson {
  id: string;
  title: string;
  content: string;
}

interface Subject {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  lessons: Lesson[];
}

const subjects: Subject[] = [
  {
    id: 'estadistica',
    name: 'Estadística',
    icon: BarChart3,
    color: 'from-blue-500 to-cyan-500',
    lessons: [
      {
        id: 'est-1',
        title: 'Introducción a la Estadística',
        content: 'La estadística es la ciencia que se encarga de recopilar, organizar, analizar e interpretar datos. Se divide en estadística descriptiva, que resume y presenta datos, y estadística inferencial, que permite hacer predicciones basadas en muestras.',
      },
      {
        id: 'est-2',
        title: 'Medidas de Tendencia Central',
        content: 'Las medidas de tendencia central son: Media aritmética, que es la suma de todos los valores dividida entre el número de valores. Mediana, que es el valor central cuando los datos están ordenados. Moda, que es el valor que más se repite en un conjunto de datos.',
      },
      {
        id: 'est-3',
        title: 'Medidas de Dispersión',
        content: 'Las medidas de dispersión indican qué tan separados están los datos. Incluyen: Rango, que es la diferencia entre el valor máximo y mínimo. Varianza, que mide el promedio de las desviaciones al cuadrado. Desviación estándar, que es la raíz cuadrada de la varianza.',
      },
      {
        id: 'est-4',
        title: 'Probabilidad Básica',
        content: 'La probabilidad mide la posibilidad de que ocurra un evento. Va de 0 a 1, donde 0 significa imposible y 1 significa seguro. Se calcula dividiendo los casos favorables entre los casos posibles. Por ejemplo, la probabilidad de sacar cara en una moneda es 0.5.',
      },
    ],
  },
  {
    id: 'logica',
    name: 'Lógica',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    lessons: [
      {
        id: 'log-1',
        title: 'Proposiciones Lógicas',
        content: 'Una proposición es un enunciado que puede ser verdadero o falso, pero no ambos. Por ejemplo: "El sol es una estrella" es verdadero. "2 más 2 es igual a 5" es falso. Las preguntas y órdenes no son proposiciones.',
      },
      {
        id: 'log-2',
        title: 'Conectivos Lógicos',
        content: 'Los conectivos lógicos unen proposiciones. Conjunción (y): verdadera solo si ambas son verdaderas. Disyunción (o): verdadera si al menos una es verdadera. Negación (no): invierte el valor de verdad. Condicional (si entonces): falsa solo cuando el antecedente es verdadero y el consecuente falso.',
      },
      {
        id: 'log-3',
        title: 'Tablas de Verdad',
        content: 'Las tablas de verdad muestran todos los valores posibles de una proposición compuesta. Para n proposiciones simples, hay 2 elevado a n combinaciones. Se usan para verificar equivalencias lógicas y determinar si una proposición es tautología, contradicción o contingencia.',
      },
      {
        id: 'log-4',
        title: 'Silogismos',
        content: 'Un silogismo es un razonamiento con dos premisas y una conclusión. Ejemplo: Premisa 1: Todos los humanos son mortales. Premisa 2: Sócrates es humano. Conclusión: Por lo tanto, Sócrates es mortal. Los silogismos válidos siguen reglas específicas de estructura.',
      },
    ],
  },
  {
    id: 'macroeconomia',
    name: 'Macroeconomía',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
    lessons: [
      {
        id: 'mac-1',
        title: 'Introducción a la Macroeconomía',
        content: 'La macroeconomía estudia la economía en su conjunto. Analiza variables agregadas como el Producto Interno Bruto, la inflación, el desempleo y el comercio internacional. A diferencia de la microeconomía, se enfoca en el comportamiento global de la economía.',
      },
      {
        id: 'mac-2',
        title: 'Producto Interno Bruto',
        content: 'El PIB es el valor total de todos los bienes y servicios producidos en un país durante un período. Se puede calcular por el método del gasto: PIB igual a Consumo más Inversión más Gasto público más Exportaciones menos Importaciones. Es el principal indicador del tamaño de una economía.',
      },
      {
        id: 'mac-3',
        title: 'Inflación y Deflación',
        content: 'La inflación es el aumento generalizado de precios, que reduce el poder adquisitivo del dinero. La deflación es la caída generalizada de precios. Se mide con índices como el IPC (Índice de Precios al Consumidor). Los bancos centrales buscan mantener una inflación baja y estable.',
      },
      {
        id: 'mac-4',
        title: 'Política Monetaria y Fiscal',
        content: 'La política monetaria la ejecuta el banco central controlando la cantidad de dinero y las tasas de interés. La política fiscal la ejecuta el gobierno mediante impuestos y gasto público. Ambas se usan para estabilizar la economía, controlar la inflación y promover el crecimiento.',
      },
    ],
  },
];

const Classes = ({ onBack }: ClassesProps) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setSelectedLesson(null);
    speak(`Materia ${subject.name}. ${subject.lessons.length} lecciones disponibles.`);
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    speak(`${lesson.title}`);
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
    setSelectedLesson(null);
    speak('Volviendo a las materias');
  };

  const handleBackToLessons = () => {
    setSelectedLesson(null);
    speak('Volviendo a las lecciones');
  };

  // Lesson detail view
  if (selectedLesson && selectedSubject) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={handleBackToLessons}
              className="accessible-btn bg-muted text-foreground p-3 rounded-xl"
              aria-label="Volver a las lecciones"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <p className="text-muted-foreground text-sm">{selectedSubject.name}</p>
              <h1 className="text-2xl font-bold text-foreground">{selectedLesson.title}</h1>
            </div>
          </div>

          <div className="module-card">
            <div className="flex justify-end mb-4">
              <button
                onClick={() => speak(selectedLesson.content)}
                className="accessible-btn bg-primary text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2"
                aria-label="Leer contenido en voz alta"
              >
                <Volume2 className="w-5 h-5" />
                Leer en voz alta
              </button>
            </div>

            <div
              className="text-foreground text-lg leading-relaxed"
              role="article"
              aria-label={`Contenido de ${selectedLesson.title}`}
            >
              {selectedLesson.content}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Lessons list view
  if (selectedSubject) {
    const Icon = selectedSubject.icon;
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={handleBackToSubjects}
              className="accessible-btn bg-muted text-foreground p-3 rounded-xl"
              aria-label="Volver a las materias"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className={`bg-gradient-to-br ${selectedSubject.color} p-3 rounded-xl`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{selectedSubject.name}</h1>
          </div>

          <div className="space-y-4">
            {selectedSubject.lessons.map((lesson, index) => (
              <button
                key={lesson.id}
                onClick={() => handleLessonSelect(lesson)}
                onFocus={() => speak(`Lección ${index + 1}: ${lesson.title}`)}
                className="w-full module-card text-left flex items-center justify-between hover:scale-[1.01] transition-transform pulse-on-focus"
                aria-label={`Lección ${index + 1}: ${lesson.title}`}
              >
                <div className="flex items-center gap-4">
                  <span className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                  <span className="text-lg font-medium text-foreground">{lesson.title}</span>
                </div>
                <ChevronRight className="w-6 h-6 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Subjects list view
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => {
              speak('Volviendo al menú principal');
              onBack();
            }}
            className="accessible-btn bg-muted text-foreground p-3 rounded-xl"
            aria-label="Volver al menú principal"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-3 rounded-xl">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Clases</h1>
        </div>

        <p className="text-muted-foreground mb-6">
          Selecciona una materia para ver las lecciones disponibles.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <button
                key={subject.id}
                onClick={() => handleSubjectSelect(subject)}
                onFocus={() => speak(subject.name)}
                className="module-card text-left hover:scale-[1.02] transition-transform pulse-on-focus"
                aria-label={`${subject.name}. ${subject.lessons.length} lecciones`}
              >
                <div className={`bg-gradient-to-br ${subject.color} p-4 rounded-xl w-fit mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">{subject.name}</h2>
                <p className="text-muted-foreground">{subject.lessons.length} lecciones</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Classes;
