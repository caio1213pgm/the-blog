type ContainerProps = {
  children: React.ReactNode;
};

export default function Container({ children }: ContainerProps) {
  return (
    <div className="text-zinc-900 bg-gray-100 min-h-screen">
      <div className="mx-auto max-w-4xl px-2 py-4">{children}</div>
    </div>
  );
}
