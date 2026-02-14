"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";

type PageData = {
  page: string;
  locale: string;
  title: string;
  description: string;
};

export default function LocalePage() {
  const params = useParams();
  const router = useRouter();

  const locale = (params?.locale as string) || "en";
  const [data, setData] = useState<PageData | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'az', name: 'Azərbaycan', flag: '🇦🇿', short: 'AZ' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺', short: 'RU' },
    { code: 'en', name: 'English', flag: '🇬🇧', short: 'EN' }
  ];

  const currentLang = languages.find(lang => lang.code === locale) || languages[0];

  useEffect(() => {
    fetch(`/api/page?page=home&locale=${locale}`)
      .then(res => res.json())
      .then((json: PageData) => setData(json));
  }, [locale]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLocale = (code: string) => {
    setIsLangOpen(false);
    router.push(`/${code}`);
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header / Navbar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <svg viewBox="0 0 150 40" focusable="false" className="h-10 w-auto">
              <path d="M31.7348 19.5748C33.2828 18.7244 34.0803 17.4488 34.0803 15.7717C34.0803 15.252 33.9865 14.7323 33.8223 14.2598C33.6581 13.7874 33.4001 13.3386 33.0717 12.9606C32.7433 12.5827 32.3681 12.252 31.9459 11.9921C31.4533 11.685 30.8904 11.4724 30.2571 11.378C29.6473 11.2835 28.9202 11.2126 28.0758 11.2126H22.47C21.6725 11.2126 21.0861 11.4016 20.7343 11.7559C20.359 12.1339 20.1949 12.7244 20.1949 13.5276V29H27.7943C28.7091 29 29.53 28.9528 30.2102 28.8583C30.9139 28.7638 31.5237 28.5984 32.0866 28.3858C32.9544 28.0079 33.6581 27.3937 34.1741 26.5906C34.6901 25.7874 34.9481 24.8661 34.9481 23.874C34.8778 21.7953 33.8223 20.3543 31.7348 19.5748ZM23.9946 14.2126H26.6685C27.9116 14.2126 28.8498 14.3543 29.4596 14.6378C30.0226 14.8976 30.304 15.4173 30.304 16.2441C30.304 16.622 30.2102 16.9764 30.0225 17.2835C29.788 17.7087 29.4596 18.0157 29.014 18.1575C28.5449 18.3228 27.8881 18.3937 27.0438 18.3937H23.9946V14.2126ZM27.6067 26.0236H23.9946V21.252H27.4894C28.6622 21.252 29.5769 21.4409 30.1633 21.8189C30.7262 22.1969 31.0077 22.7638 31.0077 23.5906C31.0077 25.2441 29.8818 26.0236 27.6067 26.0236Z" fill="#0057C2"></path>
              <path d="M5.51195 24.8661H12.267L13.7916 28.9764H17.779L16.6766 26.1654C16.6297 26.0236 16.5593 25.8583 16.489 25.6929L11.6103 13.2441C11.4226 12.7717 11.235 12.3937 11.0239 12.0866C10.8128 11.7559 10.5314 11.4961 10.1795 11.3071C9.8277 11.1181 9.40551 11 8.88949 11C8.37348 11 7.95129 11.0945 7.59946 11.3071C7.24763 11.4961 6.96617 11.7795 6.75507 12.0866C6.54398 12.3937 6.35634 12.7953 6.1687 13.2441L1.29003 25.6929C1.21967 25.8583 1.17276 26.0236 1.1024 26.1654L0 28.9764H3.98737L5.51195 24.8661ZM8.86603 15.3465L8.88949 15.3937L8.91295 15.3465L11.235 21.8661H6.54398L8.86603 15.3465Z" fill="#0057C2"></path>
              <path d="M48.7866 19.5748C50.3347 18.7244 51.1322 17.4488 51.1322 15.7717C51.1322 15.252 51.0383 14.7323 50.8741 14.2598C50.71 13.7874 50.452 13.3386 50.1236 12.9606C49.7952 12.5827 49.4199 12.252 48.9977 11.9921C48.5052 11.685 47.9423 11.4724 47.309 11.378C46.6991 11.2835 45.972 11.2126 45.1276 11.2126H39.5219C38.7244 11.2126 38.138 11.4016 37.7862 11.7559C37.4109 12.1339 37.2467 12.7244 37.2467 13.5276V29H44.8462C45.7609 29 46.5819 28.9528 47.2621 28.8583C47.9657 28.7638 48.5756 28.5984 49.1385 28.3858C50.0063 28.0079 50.71 27.3937 51.226 26.5906C51.742 25.7874 52 24.8661 52 23.874C51.9531 21.7953 50.8742 20.3543 48.7866 19.5748ZM41.0465 14.2126H43.7203C44.9635 14.2126 45.9017 14.3543 46.5115 14.6378C47.0744 14.8976 47.3559 15.4173 47.3559 16.2441C47.3559 16.622 47.2621 16.9764 47.0744 17.2835C46.8399 17.7087 46.5115 18.0157 46.0659 18.1575C45.5968 18.3228 44.94 18.3937 44.0956 18.3937H41.0465V14.2126ZM44.6585 26.0236H41.0465V21.252H44.5413C45.714 21.252 46.6288 21.4409 47.2152 21.8189C47.7781 22.1969 48.0595 22.7638 48.0595 23.5906C48.0595 25.2441 46.9337 26.0236 44.6585 26.0236Z" fill="#0057C2"></path>
              <path d="M62.0925 11V18.3592H70.2604V11H73.3529V28.7346H70.2604V21.2547H62.0925V28.7346H59V11H62.0925Z" fill="#3BA6DE"></path>
              <path d="M80.9307 29C79.7976 29 78.7353 28.7105 77.7674 28.1314C76.7995 27.5523 76.0205 26.7802 75.454 25.815C74.8874 24.8499 74.6041 23.7882 74.6041 22.6542C74.6041 21.5201 74.8874 20.4584 75.454 19.4933C76.0205 18.5281 76.7995 17.756 77.7674 17.1769C78.7353 16.5979 79.7976 16.3083 80.9307 16.3083C82.0638 16.3083 83.1262 16.5979 84.094 17.1769C85.0619 17.756 85.8173 18.5281 86.4075 19.4933C86.9741 20.4584 87.2574 21.5201 87.2574 22.6542C87.2574 23.7882 86.9741 24.8499 86.4075 25.815C85.8409 26.7802 85.0619 27.5523 84.094 28.1314C83.1262 28.7105 82.0875 29 80.9307 29ZM80.9307 26.2011C81.5917 26.2011 82.1819 26.0563 82.7248 25.7426C83.2442 25.429 83.6691 25.0188 83.9524 24.4879C84.2357 23.9571 84.4009 23.3298 84.4009 22.6542C84.4009 21.9786 84.2593 21.3512 83.9524 20.8204C83.6455 20.2895 83.2442 19.8552 82.7248 19.5657C82.2055 19.2761 81.5917 19.1072 80.9307 19.1072C80.2697 19.1072 79.6796 19.252 79.1366 19.5657C78.6173 19.8794 78.1923 20.2895 77.9091 20.8204C77.6022 21.3512 77.4605 21.9786 77.4605 22.6542C77.4605 23.3298 77.6022 23.9571 77.9091 24.4879C78.2159 25.0188 78.6173 25.4531 79.1366 25.7426C79.6796 26.0563 80.2697 26.2011 80.9307 26.2011Z" fill="#3BA6DE"></path>
              <path d="M93.9617 18.9866C93.4423 18.9866 92.9702 19.1072 92.5453 19.3485C92.1204 19.5898 91.8135 19.9276 91.5774 20.3619C91.3413 20.7962 91.2233 21.3271 91.2233 21.9062V28.7587H88.3669V16.3324H91.2233V18.118H91.3413C91.6246 17.563 92.0495 17.0804 92.6161 16.6944C93.1827 16.3083 93.8673 16.0912 94.6935 16.0912C95.5197 16.0912 96.2988 16.3083 96.8889 16.7185C97.5027 17.1287 97.9512 17.6354 98.2817 18.2627H98.3998C98.7775 17.6595 99.3204 17.1528 100.005 16.7185C100.69 16.3083 101.469 16.0912 102.366 16.0912C103.192 16.0912 103.924 16.3083 104.561 16.7185C105.199 17.1287 105.694 17.7078 106.048 18.4799C106.402 19.2279 106.591 20.1448 106.591 21.1582V28.7587H103.735V21.5442C103.735 21.0134 103.64 20.555 103.475 20.1689C103.31 19.7828 103.05 19.4933 102.72 19.3003C102.389 19.1072 102.035 19.0107 101.61 19.0107C101.091 19.0107 100.619 19.1314 100.194 19.3727C99.769 19.6139 99.4621 19.9517 99.226 20.3861C98.9899 20.8204 98.8719 21.3512 98.8719 21.9303V28.7828H96.0155V21.3995C96.0155 20.9169 95.9211 20.4826 95.7558 20.1448C95.5906 19.7828 95.3309 19.5174 95.0004 19.3244C94.7407 19.0831 94.363 18.9866 93.9617 18.9866Z" fill="#3BA6DE"></path>
              <path d="M119.245 26.8284C118.749 27.4316 118.064 27.9383 117.191 28.3727C116.317 28.7828 115.302 29 114.169 29C113.036 29 111.903 28.7105 110.911 28.1314C109.92 27.5523 109.141 26.756 108.574 25.7668C108.008 24.7775 107.724 23.6917 107.724 22.5335C107.724 21.3753 108.008 20.2895 108.574 19.3003C109.141 18.311 109.92 17.5147 110.888 16.9357C111.856 16.3566 112.918 16.067 114.051 16.067C115.184 16.067 116.199 16.3566 117.096 16.9115C117.993 17.4665 118.725 18.2145 119.221 19.1555C119.74 20.0965 120 21.134 120 22.2681C120 22.5335 119.976 22.7989 119.953 23.0161C119.929 23.2574 119.906 23.4745 119.858 23.6434H110.817C110.911 24.126 111.124 24.5844 111.431 24.9705C111.738 25.3566 112.139 25.6944 112.611 25.9357C113.107 26.1769 113.65 26.2976 114.287 26.2976C114.972 26.2976 115.609 26.1528 116.199 25.8633C116.766 25.5737 117.262 25.2118 117.639 24.7534L119.245 26.8284ZM116.884 21.2547C116.742 20.7721 116.553 20.3619 116.294 20C116.034 19.6381 115.704 19.3485 115.302 19.1555C114.901 18.9625 114.452 18.8418 113.909 18.8418C113.366 18.8418 112.847 18.9383 112.446 19.1555C112.045 19.3727 111.69 19.6381 111.407 20C111.147 20.3619 110.935 20.7721 110.817 21.2547H116.884Z" fill="#3BA6DE"></path>
            </svg>

            {/* Language Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{currentLang.short}</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isLangOpen && (
                <>
                  {/* Backdrop overlay */}
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={() => setIsLangOpen(false)}
                  />
                  
                  <div className="absolute top-full mt-2 left-0 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLocale(lang.code)}
                        className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                          locale === lang.code ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="text-sm">{lang.name}</span>
                        {locale === lang.code && (
                          <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Secondary Button */}
            <button className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors font-medium text-sm">
              {locale === 'az' ? 'Əmlakınızı qiymətləndirin' : locale === 'ru' ? 'Оцените недвижимость' : 'Evaluate property'}
            </button>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
           
             <h1 className="text-red-600">salam</h1>
            
            
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="font-medium text-gray-700 text-sm">
                {locale === 'az' ? 'İpoteka kabineti' : locale === 'ru' ? 'Кабинет ипотеки' : 'Mortgage cabinet'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{data.title}</h1>
          <p className="text-gray-600 text-lg">{data.description}</p>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              {locale === 'az' ? 'Seçilmiş dil:' : locale === 'ru' ? 'Выбранный язык:' : 'Selected language:'}{' '}
              <span className="font-semibold">{currentLang.name} ({currentLang.short})</span>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-6 mt-12">
        <p className="text-sm text-gray-600">© 2023 ABB. All rights reserved.</p>
      </footer>
    </div>
  );
}