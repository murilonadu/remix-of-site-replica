import { memo, useEffect } from "react";
import { prefetchCheckout } from "@/lib/prefetchCheckout";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import upsellPremium from "@/assets/pergolados/upsell-premium-17.webp";

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
  selectedPlan?: 'basic' | 'premium';
}
const redirectWithParams = (baseUrl: string) => {
  const currentParams = window.location.search;
  const separator = baseUrl.includes('?') ? '&' : '?';
  const finalUrl = currentParams ? `${baseUrl}${separator}${currentParams.substring(1)}` : baseUrl;
  window.location.href = finalUrl;
};
const UpsellModal = ({
  isOpen,
  onClose,
  onAccept,
  onDecline,
  selectedPlan = 'basic'
}: UpsellModalProps) => {
  // Pop-up aberto: já deixa o checkout de R$ 17 carregando
  useEffect(() => {
    if (isOpen && selectedPlan !== 'premium') prefetchCheckout("https://ggcheckout.app/checkout/v5/wd9P6h8Tff6K2A1F2FFt");
  }, [isOpen, selectedPlan]);
  const handleAcceptClick = () => {
    if (selectedPlan === 'premium') {
      redirectWithParams("https://ggcheckout.app/checkout/v5/1TMlLGIlBL86oXifTspo");
    } else {
      redirectWithParams("https://ggcheckout.app/checkout/v5/wd9P6h8Tff6K2A1F2FFt");
    }
  };
  const handleDeclineClick = () => {
    if (selectedPlan === 'premium') {
      redirectWithParams("https://ggcheckout.app/checkout/v5/1TMlLGIlBL86oXifTspo");
    } else {
      redirectWithParams("https://ggcheckout.app/checkout/v5/tKt9vSrCBlVBoTUOW44e");
    }
  };

  // Se for pacote premium, redireciona direto sem modal
  if (selectedPlan === 'premium' && isOpen) {
    redirectWithParams("https://ggcheckout.app/checkout/v5/1TMlLGIlBL86oXifTspo");
    return null;
  }
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[94vw] max-w-[360px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-white shadow-2xl rounded-xl [&>button]:text-gray-500 [&>button]:hover:text-gray-700">
        {/* Main Light Card */}
        <div className="relative bg-white rounded-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-2.5 px-3 text-center">
            <h2 className="text-base font-bold text-white">
              🎉 Espere, veja esta oferta única! 🎉
            </h2>
          </div>

          <div className="p-4 space-y-3">
            {/* Main offer text */}
            <p className="text-center text-sm text-gray-700">Leve o meu melhor pacote por apenas:</p>

            {/* Mockup do Premium com preço e bônus */}
            <img src={upsellPremium} alt="Pacote Premium: de R$ 29,90 por R$ 17 + 4 bônus grátis" width={531} height={684} className="w-[86%] mx-auto h-auto" decoding="async" />

            {/* Persuasion text */}
            <div className="text-center bg-orange-50 rounded-xl p-3 border border-orange-200">
              <p className="text-gray-700 text-sm">
                É pouco no preço… e <span className="text-orange-600 font-semibold">enorme na vantagem</span>.
              </p>
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <Button onClick={handleAcceptClick} size="default" className="w-full bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold text-base py-4 rounded-xl shadow-md animate-bounce">
                SIM, QUERO O PREMIUM
              </Button>

              <Button onClick={handleDeclineClick} size="sm" variant="ghost" className="w-full text-gray-500 hover:text-gray-700 py-3 rounded-xl text-xs">
                Não, quero continuar com pacote básico
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>;
};
export default UpsellModal;