

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">


      {/* Bottom */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">
              Rent<span className="text-accent">Ease</span>
            </span>
            <span className="text-primary-foreground/40 text-sm">© 2026 All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
