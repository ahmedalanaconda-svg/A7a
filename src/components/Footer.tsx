const Footer = () => {
  return (
    <footer className="py-8 px-[9%] bg-secondary/30 border-t border-border">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © 2024 Royal Fitness. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
            Privacy Policy
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
