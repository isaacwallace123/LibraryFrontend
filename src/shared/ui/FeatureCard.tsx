import type { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="glass-panel feature-card-hover flex h-full flex-col p-6">
      <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
        {icon}
      </div>
      <h3 className="text-base font-semibold md:text-lg">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default FeatureCard;
