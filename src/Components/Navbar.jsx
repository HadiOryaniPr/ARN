import React, { Component } from "react";

export default class Navbar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isMenuOpen: false,
      isDropdownOpen: false,
      scrollDirection: "up", // default
    };
    this.lastScrollY = 0;
  }

  componentDidMount() {
    window.addEventListener("scroll", this.handleScroll);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  }

  handleScroll = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > this.lastScrollY) {
      // scrolling down
      this.setState({ scrollDirection: "down" });
    } else {
      // scrolling up
      this.setState({ scrollDirection: "up" });
    }
    this.lastScrollY = currentScrollY;
  };

  toggleMenu = () => {
    this.setState((prevState) => ({
      isMenuOpen: !prevState.isMenuOpen,
      isDropdownOpen: false,
    }));
  };

  toggleDropdown = () => {
    this.setState((prevState) => ({
      isDropdownOpen: !prevState.isDropdownOpen,
    }));
  };

  render() {
    const { isMenuOpen, isDropdownOpen, scrollDirection } = this.state;

    const navbarStyle =
      scrollDirection === "down"
        ? "bg-[#192350] shadow-xl"
        : "bg-[#192350]/50 backdrop-blur-md border-b border-white/20 shadow-lg";

    return (
      <nav className={`z-20 fixed w-full text-[#ffd700] transition-all duration-500 ${navbarStyle}`}>
        <div className="flex flex-row-reverse justify-between items-center p-4">
          {/* Logo */}
          <div className="flex ml-5 flex-row-reverse items-center gap-5">
            <div>
              <span className="text-3xl text-[#ffd700] font-extrabold">A</span>
              <span className="text-3xl text-white font-extrabold">R</span>
              <span className="text-3xl text-[#ffd700] font-extrabold">N</span>
            </div>
            <img
              src="./../../public/logo amin rahnavard0.svg"
              width={40}
              alt="ARN"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={this.toggleMenu}
            className="text-base sm:hidden bg-[#ffd700]/20 backdrop-blur-md px-3 py-1 rounded-md text-[#ffd700] font-bold border border-[#ffd700]/30"
          >
            Menu
          </button>

          {/* Desktop Menu */}
          <ul className="hidden mr-5 sm:flex flex-row gap-10 font-bold cursor-pointer items-center">
            <li className="hover:text-white transition-colors">صفحه اصلی</li>

            {/* Dropdown */}
            <li className="relative group hover:text-white">
              <div className="flex flex-row-reverse items-center gap-1 select-none">
                خدمات <span className="text-xs mt-1">▼</span>
              </div>
              <ul className="absolute bg-[#192350]/70 backdrop-blur-lg border border-white/20 top-full left-1/2 -translate-x-1/2 shadow-2xl rounded-xl mt-2 w-52 z-50 text-right opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out">
                <li className="px-4 py-2 hover:bg-white/10">حمل و نقل جاده‌ای</li>
                <li className="px-4 py-2 hover:bg-white/10">حمل و نقل ریلی</li>
                <li className="px-4 py-2 hover:bg-white/10">خدمات انبارداری</li>
              </ul>
            </li>

            <li className="hover:text-white transition-colors">نمایندگان</li>
            <li className="hover:text-white transition-colors">درباره ما</li>
            <li className="hover:text-white transition-colors">همکاری با ما</li>
            <li className="hover:text-white transition-colors">تماس با ما</li>
          </ul>
        </div>

        {/* Mobile Menu */}
        <div
          className={`sm:hidden transition-all duration-500 overflow-hidden ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col text-right font-bold px-6 pb-4 bg-[#192350]/70 backdrop-blur-lg border-t border-white/20">
            <li className="py-2 border-b border-white/20 hover:text-white">صفحه اصلی</li>

            <li
              className="py-2 border-b border-white/20 hover:text-white"
              onClick={this.toggleDropdown}
            >
              <div className="flex flex-row justify-between items-center">
                خدمات <span className="text-xs">▼</span>
              </div>

              {/* Dropdown */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  isDropdownOpen ? "max-h-40 mt-2" : "max-h-0"
                }`}
              >
                <ul className="bg-[#192350]/70 backdrop-blur-md rounded-md text-sm shadow border border-white/20">
                  <li className="px-4 py-2 hover:bg-white/10">حمل و نقل جاده‌ای</li>
                  <li className="px-4 py-2 hover:bg-white/10">حمل و نقل ریلی</li>
                  <li className="px-4 py-2 hover:bg-white/10">خدمات انبارداری</li>
                </ul>
              </div>
            </li>

            <li className="py-2 border-b border-white/20 hover:text-white">نمایندگان</li>
            <li className="py-2 border-b border-white/20 hover:text-white">درباره ما</li>
            <li className="py-2 border-b border-white/20 hover:text-white">همکاری با ما</li>
            <li className="py-2 hover:text-white">تماس با ما</li>
          </ul>
        </div>
      </nav>
    );
  }
}
