import { cn } from 'cn';

interface PanelProps {
    children: React.ReactNode;
    className?: string;
}

const Panel: React.FC<PanelProps> = ({ children, className }) => {
    return (
        <div
            className={cn(
                'bg-background border border-border w-full p-4 rounded-xl min-w-0',
                className,
            )}
        >
            {children}
        </div>
    );
};

export default Panel;
