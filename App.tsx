
import React, { useState, useRef, useEffect } from "react";
import { Slide } from './types';

// --- Dados dos Slides ---
const SLIDES: Slide[] = [
  {
    id: 0,
    title: "Série Metanóia: A Batalha Tem Dono",
    subtitle: "Baseado em 2 Crônicas 20",
    text: "Bem-vindos! Todos nós passamos por lutas. Hoje, vamos aprender com a história de Josafá que a batalha não é nossa, é do Senhor. Nossa parte é confiar e louvar.",
    verses: [],
    practical: [],
    animStage: 0,
  },
  {
    id: 1,
    title: "1. Deus Sabe do Seu Medo",
    subtitle: "2 Crônicas 20:3",
    text: "Quando um grande exército veio contra Judá, a Bíblia diz que 'Josafá teve medo, mas buscou ao Senhor'. A mensagem é clara: sentir medo não é o problema, mas o que fazemos com ele. Em vez de fugir, somos convidados a correr para Deus.",
    verses: [
      `2 Crônicas 20:3 (NVI) — "Ao ouvir isso, Josafá teve medo; porém, buscou ao Senhor..."`
    ],
    practical: [
      "A chave não é a ausência de medo, mas a direção que tomamos quando ele aparece.",
    ],
    animStage: 1,
  },
  {
    id: 2,
    title: "2. A Esperança Bíblica",
    subtitle: "Romanos 5:5",
    text: "A esperança cristã não é pensamento positivo. É a confiança de que Deus já está no controle, mesmo quando não vemos. Nosso futuro está nas mãos de um Deus bom.",
    verses: [
      `Romanos 5:5 (NVI) — "E a esperança não nos decepciona, porque o amor de Deus foi derramado em nosso coração..."`
    ],
    practical: [
      "É como esperar o resultado de um vestibular sabendo que você já tem a aprovação garantida."
    ],
    animStage: 2,
  },
  {
    id: 3,
    title: "3. Fique Parado e Veja o Livramento",
    subtitle: "2 Crônicas 20:17",
    text: "Deus disse a Josafá: 'Não tereis que lutar.' Ficar parado não é ser passivo, mas é um ato de confiança radical em Cristo. É entregar o controle e observar o livramento que o Senhor dará.",
    verses: [
      `2 Crônicas 20:17 (NVI) — "Vocês não precisarão lutar nesta batalha. Tomem suas posições, fiquem parados e vejam o livramento que o Senhor lhes dará..."`
    ],
    practical: [
      "Como um paciente que confia no médico durante uma cirurgia, assim devemos confiar em Jesus."
    ],
    animStage: 2,
  },
  {
    id: 4,
    title: "4. O Poder do Louvor",
    subtitle: "2 Crônicas 20:21-22",
    text: "Em um ato de fé, Josafá colocou os cantores na frente do exército. O louvor se tornou sua arma espiritual! Quando começaram a cantar, Deus agiu e derrotou os inimigos.",
    verses: [
      `2 Crônicas 20:21-22 (NVI) — "Quando começaram a cantar e a louvar, o Senhor preparou emboscadas contra os inimigos..."`
    ],
    practical: [
      "O louvor é uma arma espiritual que move o coração de Deus e fortalece o nosso."
    ],
    animStage: 3,
  },
  {
    id: 5,
    title: "5. Do Vale da Guerra ao Vale da Bênção",
    subtitle: "2 Crônicas 20:25-26",
    text: "O que começou como um vale de guerra e medo se transformou no 'Vale da Bênção'. Deus não apenas livrou seu povo, mas transformou um cenário de dor em um testemunho de vitória e provisão.",
    verses: [
      `2 Crônicas 20:25-26 (NVI) — "No quarto dia, eles se reuniram no vale de Beraca, onde louvaram o Senhor."`
    ],
    practical: [
      "Deus é especialista em transformar cenários de dor em testemunhos de vitória."
    ],
    animStage: 4,
  },
  {
    id: 6,
    title: "Conclusão: A Batalha é do Senhor",
    subtitle: "O que aprendemos com Josafá",
    text: "A história de Josafá nos ensina a levar nossos medos a Deus, a confiar na Sua soberania, a ficar firmes na Sua promessa de livramento e a usar o louvor como uma declaração de fé. Lembre-se: não importa o tamanho do exército à sua frente, a batalha pertence ao Senhor.",
    verses: [],
    practical: [],
    animStage: 0,
  }
];

// --- Animação do Canvas ---
interface CanvasAnimationProps {
  stage: number;
  playOnceKey: number;
}

const CanvasAnimation: React.FC<CanvasAnimationProps> = ({ stage, playOnceKey }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const tRef = useRef(0);

  useEffect(() => {
    tRef.current = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = 900;
    canvas.height = 360;

    let enemies = [
      { x: -100, y: 150, speed: 0.6, label: 'Moabe' },
      { x: -180, y: 220, speed: 0.5, label: 'Amom' },
      { x: -260, y: 120, speed: 0.7, label: 'Meunitas' }
    ];

    let singers = [{ x: 50, y: 160, label: 'Cantores' }];
    let notes: { x: number, y: number, size: number, created: number }[] = [];

    function drawBackground(t: number) {
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#87ceeb');
      grad.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#ffdf80';
      ctx.beginPath();
      ctx.arc(80, 80, 35, 0, Math.PI * 2);
      ctx.fill();

      const drawCloud = (x: number, y: number, size: number) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.6, 0, Math.PI * 2);
        ctx.arc(x + size * 0.5, y - size * 0.2, size * 0.7, 0, Math.PI * 2);
        ctx.arc(x + size, y, size * 0.6, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      };
      
      drawCloud(200 + (t / 10 % (canvas.width + 100)), 70, 40);
      drawCloud(500 + (t / 15 % (canvas.width + 150)), 100, 50);

      ctx.fillStyle = '#90ee90';
      ctx.fillRect(0, canvas.height - 80, canvas.width, 80);
      
      ctx.fillStyle = '#6b4f3b';
      ctx.fillRect(720, canvas.height - 180, 140, 100);
    }

    function drawCharacter(x: number, y: number, label: string, color = '#fcd34d', t = 0, options: { bob?: boolean, tremble?: boolean, jump?: boolean } = {}) {
      let animY = y;
      let animX = x;
      if (options.bob) animY += Math.sin(t / 10) * 3;
      if (options.tremble) animX += Math.sin(t * 2) * 2;
      if (options.jump) animY -= Math.abs(Math.sin(t / 8) * 10);

      ctx.fillStyle = color;
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(animX, animY - 18, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(animX - 10, animY - 2, 20, 30);
      ctx.strokeRect(animX - 10, animY - 2, 20, 30);
      ctx.beginPath();
      ctx.moveTo(animX - 8, animY + 28); ctx.lineTo(animX - 8, animY + 48);
      ctx.moveTo(animX + 8, animY + 28); ctx.lineTo(animX + 8, animY + 48);
      ctx.stroke();
      ctx.font = '14px "Segoe UI", sans-serif';
      ctx.fillStyle = '#1f2937';
      ctx.textAlign = 'center';
      ctx.fillText(label, animX, animY + 68);
    }
    
    function drawNote(note: { x: number, y: number, size: number, created: number }, t: number) {
      const lifetime = t - note.created;
      const wobbleX = note.x + Math.sin(lifetime / 5) * 8;
      const wobbleY = note.y - (lifetime * 1.5);
      const alpha = Math.max(0, 1 - (lifetime / 60));
      ctx.fillStyle = `rgba(29, 78, 216, ${alpha})`;
      ctx.font = `${note.size}px serif`;
      ctx.fillText('♪', wobbleX, wobbleY);
    }
    
    function drawSparkle(x: number, y: number, t: number) {
      const progress = (t % 40) / 40;
      const size = 12 * Math.sin(progress * Math.PI);
      ctx.fillStyle = `rgba(255, 255, 150, ${1 - progress})`;
      ctx.beginPath();
      ctx.moveTo(x, y - size); ctx.lineTo(x + size, y); ctx.lineTo(x, y + size); ctx.lineTo(x - size, y);
      ctx.closePath();
      ctx.fill();
    }


    function step() {
      tRef.current += 1;
      const t = tRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackground(t);

      if (stage === 1) {
        enemies.forEach(e => {
          if (e.x < 550) e.x += e.speed;
          drawCharacter(e.x, e.y, e.label, '#f87171', t, { bob: true });
        });
        drawCharacter(700, 240, 'Judá', '#60a5fa', t, { tremble: true });
      } else if (stage === 2) {
        drawCharacter(700, 240, 'Judá', '#60a5fa', t, { bob: true });
        
        const prophetX = 300, prophetY = 140;
        ctx.fillStyle = `rgba(255, 255, 150, ${0.5 + Math.sin(t/15) * 0.2})`;
        ctx.beginPath();
        ctx.arc(prophetX, prophetY - 10, 50, 0, 2 * Math.PI);
        ctx.fill();
        drawCharacter(prophetX, prophetY, 'Profeta', '#fcd34d', t);

        const textProgress = Math.min(1, t / 80);
        ctx.globalAlpha = textProgress;
        ctx.font = '22px "Georgia", serif';
        ctx.fillStyle = '#1e3a8a';
        ctx.textAlign = 'center';
        ctx.fillText('"A batalha não é de vocês, mas de Deus"', canvas.width / 2, 60);
        ctx.globalAlpha = 1;

      } else if (stage === 3) {
        singers[0].x = 220;
        drawCharacter(singers[0].x, singers[0].y, 'Cantores', '#fcd34d', t, { bob: true });
        if (t % 25 === 0) notes.push({ x: singers[0].x + 20, y: singers[0].y - 20, size: 20 + Math.random() * 10, created: t });
        notes.forEach(note => drawNote(note, t));
        notes = notes.filter(n => (t - n.created) < 60);

        enemies.forEach((e, i) => {
          drawCharacter(600 + i * 60, e.y, e.label, '#f87171', t * (i + 2), { tremble: true });
        });

      } else if (stage === 4) {
        drawCharacter(700, 240, 'Judá', '#60a5fa', t, { jump: true });
        for (let i = 0; i < 8; i++) {
          const x = 120 + i * 60, y = 250 - (i % 3) * 8;
          ctx.fillStyle = '#ca8a04';
          ctx.fillRect(x, y, 40, 40);
          if (i % 3 === t % 3) drawSparkle(x + 20, y + 20, t);
        }

      } else if (stage === 5) {
        drawCharacter(300, 220, 'Jovem A', '#818cf8', t, { bob: true });
        drawCharacter(380, 220, 'Jovem B', '#a78bfa', t + 10, { bob: true });
        drawCharacter(460, 220, 'Jovem C', '#f472b6', t + 20, { bob: true });

      } else {
        const title = 'A Batalha Tem Dono';
        const progress = Math.min(1, t / 90);
        ctx.globalAlpha = progress;
        ctx.font = `bold ${36 + 8 * (1 - progress)}px "Georgia", serif`;
        ctx.fillStyle = '#1e3a8a';
        ctx.textAlign = 'center';
        ctx.fillText(title, canvas.width / 2, 160);
        ctx.font = '24px "Georgia", serif';
        ctx.fillStyle = '#172554';
        ctx.fillText('2 Crônicas 20', canvas.width / 2, 210);
        ctx.globalAlpha = 1;
      }
      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [stage, playOnceKey]);

  return (
    <div className="w-full bg-white p-2 rounded-2xl shadow-lg border border-slate-200">
      <canvas ref={canvasRef} className="w-full rounded-xl" />
    </div>
  );
}

// --- Ícones SVG para os botões ---
const IconChevronLeft: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" /></svg>;
const IconChevronRight: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" /></svg>;

// --- Componente Principal ---
export default function App() {
  const [index, setIndex] = useState<number>(0);
  const [animKey, setAnimKey] = useState<number>(0);

  function next() {
    if (index < SLIDES.length - 1) {
      setIndex(index + 1);
      setAnimKey(k => k + 1);
    }
  }

  function prev() {
    if (index > 0) {
      setIndex(index - 1);
      setAnimKey(k => k + 1);
    }
  }

  function goToStart() {
    setIndex(0);
    setAnimKey(k => k + 1);
  }

  const slide: Slide = SLIDES[index];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="border-b border-slate-200 pb-6 mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Série Metanóia
            </h1>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <section className="lg:col-span-3 flex flex-col justify-between">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200">

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{slide.title}</h2>
              {slide.subtitle && <p className="text-sm text-slate-500 mt-1">{slide.subtitle}</p>}

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700">{slide.text}</p>

              {slide.verses?.length > 0 && (
                <div className="mt-6 p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500">
                  <h3 className="font-semibold text-blue-900">Base Bíblica</h3>
                  {slide.verses.map((v, idx) => (
                    <blockquote key={idx} className="mt-2 text-sm leading-relaxed text-blue-800/90 italic">&quot;{v.split('— "')[1] || v}</blockquote>
                  ))}
                </div>
              )}

              {slide.practical?.length > 0 && (
                <div className="mt-6 p-4 rounded-lg bg-emerald-50 border-l-4 border-emerald-500">
                  <h3 className="font-semibold text-emerald-900">Mensagem Principal</h3>
                  <ul className="list-disc list-inside mt-2 text-sm space-y-1 text-emerald-800/90">
                    {slide.practical.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>
              )}
            </div>

            {/* Controles de Navegação */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={prev}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={index === 0}
                aria-label="Slide anterior"
              >
                <IconChevronLeft />
                Anterior
              </button>

              <button
                onClick={next}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                disabled={index === SLIDES.length - 1}
                aria-label="Próximo slide"
              >
                Próximo
                <IconChevronRight />
              </button>
            </div>
          </section>

          <aside className="lg:col-span-2 flex flex-col justify-center">
            <CanvasAnimation stage={slide.animStage} playOnceKey={animKey} />
            <div className="text-center mt-6">
              <p className="text-sm text-slate-500">Slide {index + 1} de {SLIDES.length}</p>
              <button onClick={goToStart} className="text-sm text-indigo-600 hover:underline mt-1">
                Voltar ao Início
              </button>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
