import { scrollToSection } from '../utils/scroll';

export default function SectionLink({ to, className, children, onAfterNavigate, ...rest }) {
  const sectionId = to.replace(/^#/, '');

  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(sectionId);
        onAfterNavigate?.();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}