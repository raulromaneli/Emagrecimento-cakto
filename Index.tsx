import { useNavigate } from "react-router-dom";
import { Camera, ArrowRight, Sparkles, Target, Zap } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="w-full py-4 px-6 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-gradient">
          NutriScan
        </h1>
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <svg
            className="w-6 h-6 text-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center px-4 py-8 md:py-16">
        <div className="text-center max-w-2xl mx-auto animate-fade-in">
          {/* Icon */}
          <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
            <Camera className="w-10 h-10 md:w-12 md:h-12 text-primary" />
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Descubra os Nutrientes
            <br />
            <span className="text-gradient">das Suas Refeições</span>
          </h2>

          <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-lg mx-auto">
            Tire uma foto da sua comida e descubra instantaneamente informações
            sobre proteínas, carboidratos, fibras e muito mais.
          </p>

          <button
            onClick={() => navigate("/quiz")}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105"
          >
            Começar Quiz
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          <p className="text-sm text-muted-foreground mt-4">
            Quiz de 3 minutos • 100% gratuito
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl w-full">
          <div
            className="bg-card rounded-xl p-6 shadow-card animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              Foto Inteligente
            </h3>
            <p className="text-muted-foreground text-sm">
              Tire uma foto e nossa IA analisa os nutrientes automaticamente.
            </p>
          </div>

          <div
            className="bg-card rounded-xl p-6 shadow-card animate-fade-in"
            style={{ animationDelay: "300ms" }}
          >
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              Dados Precisos
            </h3>
            <p className="text-muted-foreground text-sm">
              Proteínas, carboidratos, fibras, gorduras e calorias detalhadas.
            </p>
          </div>

          <div
            className="bg-card rounded-xl p-6 shadow-card animate-fade-in"
            style={{ animationDelay: "400ms" }}
          >
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              Plano Personalizado
            </h3>
            <p className="text-muted-foreground text-sm">
              Receba recomendações baseadas nos seus objetivos nutricionais.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
