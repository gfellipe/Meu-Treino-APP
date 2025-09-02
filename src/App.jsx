import { useState } from "react";

const treino = {
  Segunda: [
    {
      nome: "Supino reto com halteres",
      series: "3 séries (6–12 rep)",
      img: "https://www.hipertrofia.org/blog/wp-content/uploads/2020/06/dumbbell-bench-press.gif",
      opcoes: [
        { nome: "Supino reto com barra", series: "3 séries (6–12 rep)" },
        { nome: "Supino na máquina", series: "3 séries (6–12 rep)" }
      ]
    },
    {
      nome: "Supino inclinado com halteres",
      series: "3 séries (6–12 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/supino-inclinado-com-halteres.gif",
      opcoes: [
        { nome: "Supino inclinado barra", series: "3 séries (6–12 rep)" }
      ]
    },
    {
      nome: "Crossover",
      series: "3 séries (12–15 rep)",
      img: "https://i0.wp.com/meutreinador.com/wp-content/uploads/2024/04/Crossover-polia-alta.gif?fit=1080%2C1080&ssl=1",
      opcoes: [
        { nome: "Peck deck", series: "3 séries (12–15 rep)" }
      ]
    },
    {
      nome: "Elevação lateral",
      series: "3 séries (12–15 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/ombros-elevacao-lateral-de-ombros-com-halteres.gif",
      opcoes: [
        { nome: "Elevação lateral polia", series: "3 séries (12–15 rep)" }
      ]
    },
    {
      nome: "Desenvolvimento",
      series: "3 séries (6–12 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/desenvolvimento-para-ombros-com-halteres.gif",
      opcoes: [
        { nome: "Desenvolvimento barra", series: "3 séries (6–12 rep)" },
        { nome: "Arnold press", series: "3 séries (6–12 rep)" }
      ]
    },
    {
      nome: "Tríceps corda",
      series: "3 séries (8–12 rep)",
      img: "https://i0.wp.com/omelhortreino.com.br/wp-content/uploads/2025/04/Triceps-na-polia-com-corda.gif?resize=550%2C550&ssl=1",
      opcoes: [
        { nome: "Tríceps barra V", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Tríceps coice/francês",
      series: "3 séries (8–12 rep)",
      img: "https://i0.wp.com/omelhortreino.com.br/wp-content/uploads/2025/04/Triceps-Coice-com-Cabo.gif?resize=550%2C550&ssl=1",
      opcoes: [
        { nome: "Tríceps testa barra W", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Abdômen: Prancha",
      series: "3 x 30–45s",
      img: "https://www.santander.pt/images/particulares/blogue/artigos/interior/prancha-exercicios-abdominais.gif"
    },
    {
      nome: "Abdômen: Elevação de pernas",
      series: "3 x 12–15",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2021/03/abdominal-no-chao-com-elevacao-de-pernas-esticadas.gif"
    },
    {
      nome: "Cardio: Corrida leve",
      series: "10–15 min",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj17Qsoddm3fr7PINzCe-mgkUBwJ8veDg9hA&s"
    }
  ],
  Terça: [
    {
      nome: "Puxada alta",
      series: "3 séries (8–12 rep)",
      img: "https://treinototal.com.br/wp-content/uploads/2025/06/puxada-alta-na-polia-pegada-pronada.gif",
      opcoes: [
        { nome: "Barra fixa", series: "3 séries (máximo rep)" }
      ]
    },
    {
      nome: "Remada curvada",
      series: "3 séries (8–12 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/costas-remada-curvada-.gif",
      opcoes: [
        { nome: "Remada T-bar", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Remada baixa",
      series: "3 séries (8–12 rep)",
      img: "https://media.tenor.com/vy_b35185M0AAAAM/remada-baixa-triangulo.gif",
      opcoes: [
        { nome: "Remada máquina", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Rosca direta (Scott)",
      series: "3 séries (8–12 rep)",
      img: "https://treinomestre.com.br/wp-content/uploads/2023/11/rosca-scott-na-polia.gif",
      opcoes: [
        { nome: "Rosca direta barra W", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Rosca martelo",
      series: "3 séries (8–12 rep)",
      img: "https://i.pinimg.com/originals/60/6d/2a/606d2a9068de9614d2228852b53057d8.gif",
      opcoes: [
        { nome: "Martelo alternado", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Abdômen: Prancha lateral",
      series: "3 x 30–45s",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/prancha-lateral.gif"
    },
    {
      nome: "Abdômen: Crunch",
      series: "3 x 15–20",
      img: "https://i.imgur.com/UJAnRhJ.gif"
    }
  ],
  Quarta: [
    {
      nome: "Agachamento livre",
      series: "4 séries (6–12 rep)",
      img: "https://media.tenor.com/Re3T3B66V9UAAAAM/barbellsquats-gymexercisesmen.gif",
      opcoes: [
        { nome: "Agachamento smith", series: "4 séries (6–12 rep)" }
      ]
    },
    {
      nome: "Leg press",
      series: "4 séries (8–12 rep)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTAy0_arCWsLMFEzufwDQwLK-yFCOPevp0dA&s",
      opcoes: [
        { nome: "Hack machine", series: "4 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Stiff",
      series: "3 séries (8–12 rep)",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvglbmV3KoEbvDSb0k5MNC7A9-Yz_6mEYvBg&s",
      opcoes: [
        { nome: "Peso morto romeno", series: "3 séries (8–12 rep)" }
      ]
    },
    {
      nome: "Cadeira extensora",
      series: "3 séries (12–15 rep)",
      img: "https://image.tuasaude.com/media/article/ov/fb/cadeira-extensora_75064.gif?width=686&height=487"
    },
    {
      nome: "Mesa flexora",
      series: "3 séries (12–15 rep)",
      img: "https://www.hipertrofia.org/blog/wp-content/uploads/2024/12/flexora-com-halteres-no-banco.gif"
    },
    {
      nome: "Panturrilha em pé",
      series: "3 séries (15–20 rep)",
      img: "https://www.hipertrofia.org/blog/wp-content/uploads/2023/03/elevacao-de-panturrilhas-com-o-peso-do-corpo.gif"
    },
    {
      nome: "Abdômen: Prancha",
      series: "3 x 30–45s",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3XCHfqI1oOnUXiro7f2DeRZA0V7D-lmu5sw&s"
    }
  ],
  Sexta: [
    {
      nome: "Supino inclinado",
      series: "3 séries (6–12 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/supino-inclinado-com-halteres.gif"
    },
    {
      nome: "Crossover",
      series: "3 séries (12–15 rep)",
      img: "https://i0.wp.com/meutreinador.com/wp-content/uploads/2024/04/Crossover-polia-alta.gif?fit=1080%2C1080&ssl=1"
    },
    {
      nome: "Remada baixa",
      series: "3 séries (8–12 rep)",
      img: "https://media.tenor.com/vy_b35185M0AAAAM/remada-baixa-triangulo.gif"
    },
    {
      nome: "Puxada alta",
      series: "3 séries (8–12 rep)",
      img: "https://treinototal.com.br/wp-content/uploads/2025/06/puxada-alta-na-polia-pegada-pronada.gif"
    },
    {
      nome: "Elevação lateral",
      series: "3 séries (12–15 rep)",
      img: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/ombros-elevacao-lateral-de-ombros-com-halteres.gif"
    },
    {
      nome: "Tríceps corda",
      series: "3 séries (8–12 rep)",
      img: "https://i0.wp.com/omelhortreino.com.br/wp-content/uploads/2025/04/Triceps-na-polia-com-corda.gif?resize=550%2C550&ssl=1"
    },
    {
      nome: "Tríceps francês",
      series: "3 séries (8–12 rep)",
      img: "https://www.hipertrofia.org/blog/wp-content/uploads/2025/01/triceps-frances-na-polia-alta-com-corda.gif"
    },
    {
      nome: "Rosca direta",
      series: "3 séries (8–12 rep)",
      img: "https://www.hipertrofia.org/blog/wp-content/uploads/2024/02/barbell-standing-close-grip-curl.gif"
    },
    {
      nome: "Rosca martelo",
      series: "3 séries (8–12 rep)",
      img: "https://i.pinimg.com/originals/60/6d/2a/606d2a9068de9614d2228852b53057d8.gif"
    },
    {
      nome: "Abdômen: Prancha",
      series: "3 x 30–45s",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3XCHfqI1oOnUXiro7f2DeRZA0V7D-lmu5sw&s"
    }
  ]
};

export default function App() {
  const [diaSelecionado, setDiaSelecionado] = useState("Segunda");
  const [exercicioSelecionado, setExercicioSelecionado] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 p-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
        Meu Treino
      </h1>

      {/* Dias da semana */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {Object.keys(treino).map((dia) => (
          <button
            key={dia}
            onClick={() => setDiaSelecionado(dia)}
            className={`px-4 py-2 rounded-full whitespace-nowrap shadow-md transition-all duration-300 ${
              diaSelecionado === dia
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-blue-400 border border-blue-500"
            }`}
          >
            {dia}
          </button>
        ))}
      </div>

      {/* Lista de exercícios */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[65vh] overflow-y-auto p-1">
        {treino[diaSelecionado].map((ex, index) => (
          <div
            key={index}
            onClick={() => setExercicioSelecionado(ex)}
            className="bg-gray-800 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-lg hover:bg-gray-700 transition duration-300"
          >
            <h3 className="font-semibold text-lg text-blue-300">{ex.nome}</h3>
            <p className="text-sm text-gray-300">{ex.series}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {exercicioSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-md w-full shadow-lg overflow-y-auto max-h-[90vh] text-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">
              {exercicioSelecionado.nome}
            </h2>
            <p className="mb-2">{exercicioSelecionado.series}</p>
            {exercicioSelecionado.img && (
              <img
                src={exercicioSelecionado.img}
                alt={exercicioSelecionado.nome}
                className="w-full rounded-lg mb-4"
              />
            )}
            {exercicioSelecionado.opcoes && (
              <div className="mt-2">
                <p className="font-semibold text-blue-300">Opções alternativas:</p>
                <ul className="list-disc list-inside text-sm text-gray-300">
                  {exercicioSelecionado.opcoes.map((alt, i) => (
                    <li key={i}>
                      {alt.nome} – {alt.series}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button
              onClick={() => setExercicioSelecionado(null)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700 transition"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
