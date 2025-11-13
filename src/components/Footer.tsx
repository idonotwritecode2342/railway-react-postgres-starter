export default function Footer() {
  return (
    <footer className="w-full py-4 px-4 text-center text-zinc-500 text-sm">
      <div className="max-w-md mx-auto space-y-2">
        <div className="border-t border-zinc-800 pt-3">
          <p>&copy; {new Date().getFullYear()} Bun Todo. All rights reserved.</p>
        </div>
        <div>
          <a 
            href="#privacy" 
            className="text-zinc-400 hover:text-zinc-300 transition-colors underline"
            onClick={(e) => {
              e.preventDefault();
              // In a real app, this would link to a dedicated privacy policy page
              alert(
                "Privacy Policy\n\n" +
                "We are committed to protecting your privacy. This todo application:\n\n" +
                "• Stores your tasks locally in a PostgreSQL database\n" +
                "• Does not share your data with third parties\n" +
                "• Does not use tracking cookies\n" +
                "• Does not collect personal information beyond what you enter in your tasks\n\n" +
                "For questions, please contact support."
              );
            }}
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
