export type AboutCardProps = {
  title: string;
  description: string;
};

export type FormFieldProps = {
  label: string;
  placeholder: string;
};

export type JoinCardProps = {
  heading: string;
  info: React.ReactNode;
  showButton?: boolean;
};

export type ContactFormFieldProps = {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  rows?: number;
  className?: string;
};

export type ContactInfoCardProps = {
  title: string;
  description: string;
};

export type AnimatedWordsProps = {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
};