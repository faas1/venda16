import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useLocation } from "wouter";

interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
  buttonVariant: "default" | "outline";
}

const plans: PricingPlan[] = [
  {
    id: "bronze",
    name: "Bronze - Setup Rápido",
    monthlyPrice: 197,
    annualPrice: 148, // 25% off (3 meses grátis)
    description: "Pare de pagar salários desnecessários hoje mesmo • Economia de R$ 3.303/mês vs funcionário",
    features: [
      "Chat IA humanizado",
      "Conversas ilimitadas",
      "Encaminhamento para dono",
      "Dashboard básico",
      "Atendimento 24/7",
      "Setup em 24h"
    ],
    buttonText: "Começar Agora - R$ 197",
    buttonVariant: "outline"
  },
  {
    id: "prata",
    name: "Prata - IA + Agenda",
    monthlyPrice: 497,
    annualPrice: 373, // 25% off (3 meses grátis)
    description: "Para empresas que querem automatizar agendamentos • Economia de R$ 3.703/mês vs funcionário",
    features: [
      "Tudo do Bronze +",
      "Agendamento automático",
      "Google Calendar integrado",
      "Multi-usuários (até 3)",
      "Setup personalizado",
      "Suporte prioritário"
    ],
    popular: true,
    buttonText: "Escolher Prata - R$ 497",
    buttonVariant: "default"
  },
  {
    id: "ouro",
    name: "Ouro - Automação Completa",
    monthlyPrice: 697,
    annualPrice: 523, // 25% off (3 meses grátis)
    description: "Para empresas que querem substituir múltiplos funcionários • Economia de R$ 5.803/mês vs funcionários",
    features: [
      "Tudo do Prata +",
      "Gravação + transcrição reuniões",
      "Follow-up inteligente",
      "Sistema pausa/despause IA",
      "Success Manager dedicado",
      "SLA 99,9% uptime"
    ],
    buttonText: "Escolher Ouro - R$ 697",
    buttonVariant: "outline"
  },
  {
    id: "enterprise",
    name: "Enterprise - White Label",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "Solução white label para agências e grandes empresas",
    features: [
      "Volume ilimitado",
      "White label completo",
      "Desenvolvimento dedicado",
      "Suporte 24/7",
      "Consultoria estratégica"
    ],
    buttonText: "Solicitar Proposta",
    buttonVariant: "default"
  }
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [, setLocation] = useLocation();

  const handlePlanSelect = (plan: PricingPlan) => {
    if (plan.id === "enterprise") {
      // Redirect to contact or custom quote
      window.open("https://wa.me/5511999999999?text=Gostaria%20de%20mais%20informações%20sobre%20o%20plano%20" + plan.name, "_blank");
    } else {
      // Redirect to checkout
      setLocation(`/checkout?plan=${plan.id}&annual=${isAnnual}`);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" data-testid="pricing-title">Substitua Funcionários por Automação Inteligente</h2>
          <p className="text-xl text-muted-foreground mb-4">Economize até R$ 5.800/mês vs contratar secretária e atendente</p>
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6 mx-auto max-w-2xl">
            <p className="text-accent font-semibold text-lg">⚡ Comece hoje e substitua sua secretária em 24h</p>
            <p className="text-muted-foreground text-sm mt-1">Sem teste grátis - Resultados imediatos garantidos</p>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className="text-muted-foreground">Mensal</span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              data-testid="annual-toggle"
            />
            <span className="text-muted-foreground">
              Anual <span className="text-accent font-semibold">(3 meses grátis)</span>
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-card rounded-2xl p-6 hover:shadow-lg transition-shadow relative ${
                plan.popular ? "border-2 border-primary" : "border border-border"
              } ${plan.id === "enterprise" ? "bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-dashed border-primary/30" : ""}`}
              data-testid={`plan-${plan.id}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    ⭐ Mais Escolhido
                  </span>
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  {plan.id === "enterprise" ? (
                    <span className="text-3xl font-bold">Sob consulta</span>
                  ) : (
                    <>
                      <span className="text-3xl font-bold">
                        R$ {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground">/mês</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <i className="fas fa-check text-accent mr-2"></i>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                className="w-full"
                variant={plan.buttonVariant}
                onClick={() => handlePlanSelect(plan)}
                data-testid={`button-select-${plan.id}`}
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-8 mx-auto max-w-4xl">
            <h3 className="text-lg font-semibold mb-4">🔥 Setup Imediato</h3>
            <p className="text-muted-foreground mb-4">Configuração em até 24h após pagamento</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center">
                <i className="fas fa-users text-accent mr-2"></i>Mais de 300 empresas economizam milhares mensalmente
              </div>
              <div className="flex items-center justify-center">
                <i className="fas fa-clock text-accent mr-2"></i>Setup médio: 18 horas após contratação
              </div>
              <div className="flex items-center justify-center">
                <i className="fas fa-chart-line text-accent mr-2"></i>94% mantêm o serviço após primeiro mês
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
