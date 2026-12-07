import { Button } from "@/components/Button";
import { getEmail, getPhone, routes } from "@/config/site";

export function ConsultationActions({
  variant = "solid",
}: {
  variant?: "solid" | "outline" | "light";
}) {
  const phone = getPhone();
  const email = getEmail();
  const secondary = variant === "light" ? "light" : "outline";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button href={phone ? phone.href : `${routes.contact}#telefon`} variant={variant}>
        Zadzwoń
      </Button>
      <Button href={email ? email.href : `${routes.contact}#email`} variant={secondary}>
        Napisz wiadomość
      </Button>
    </div>
  );
}
