import React from 'react';

export default function App() {
  return (
    <div className="bg-white text-cassina-dark font-display">
      {/* Header & Navigation */}
      <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {/* Top Utility Bar */}
          <div className="flex justify-end items-center py-2 gap-6 text-[10px] tracking-widest font-medium border-b border-gray-50">
            <a className="hover:text-primary" href="#">プロフェッショナル</a>
            <a className="hover:text-primary" href="#">オンラインストア</a>
            <a className="hover:text-primary" href="#">お問い合わせ</a>
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="material-symbols-outlined text-sm">search</span>
            </div>
          </div>
          {/* Main Nav */}
          <div className="flex items-center justify-between py-5">
            <div className="flex-1 flex gap-6 text-[11px] tracking-[0.2em] font-bold">
              <a className="hover:opacity-60" href="#">プロダクト</a>
              <a className="hover:opacity-60" href="#">ブランド</a>
              <a className="hover:opacity-60" href="#">プロジェクト</a>
            </div>
            <div className="flex-shrink-0 px-8">
              <h1 className="text-2xl font-black tracking-[-0.05em] uppercase">Cassina ixc.</h1>
            </div>
            <div className="flex-1 flex justify-end gap-6 text-[11px] tracking-[0.2em] font-bold">
              <a className="hover:opacity-60" href="#">マガジン</a>
              <a className="hover:opacity-60" href="#">サポート</a>
              <a className="hover:opacity-60" href="#">ショップ</a>
              <a className="hover:opacity-60" href="#">カタログ</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDa_jgcYaZt5AHCQAbaeaTyQdVu2S1yRUXDn7gX7w5FrVpofDAMF82paicnKtWdpeA0JMkcnvfXVs0wvmVzu_FYqwwClDqO1BAnZl68b9D9-WTXqzw4TwHjcq1C8uOAapNuQCpuqJcboT1r_z0zNPycvddxhsWZkafSUMimhqxIaYfzdZYBuD6-cmGPtN-rlGslgFUNGA6VCHmzeUKvc-eKvO4FPfVmX5c0HadhltrZwnLAfnIXhqU4CuppIhEbZ_y-PkFigBc22B4')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-white text-center">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-4">CASSINA ixc.</h2>
          <p className="text-sm tracking-[0.4em] font-light uppercase">The Art of Living - 卓越したデザイン</p>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-white text-3xl font-extralight">expand_more</span>
        </div>
      </section>

      {/* News Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
        <div className="flex justify-between items-end mb-12">
          <h3 className="text-2xl font-bold tracking-tight">ニュース</h3>
          <a className="flex items-center gap-2 text-xs font-bold tracking-widest hover:text-primary" href="#">
            詳細を見る <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* News Item 1 */}
          <div className="group cursor-pointer">
            <div className="aspect-[16/10] overflow-hidden mb-4 bg-gray-100">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Society 2026 Spring Summer collection fabrics display" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS4RZCZLrMxh8HmRkqBWKXGK57SE8eTP0LfjeA8rIStQHq-xSe4HYJBZyC-wvAs5oNXjH1QbDKOAJBooNTOHQBnWmlqLkw4guGRkKWxx8ivMkm9HgHhmXV4ElZg7OmkWOTMndFjVSL2GI861vvOgCJw_Pv3sIH-Mr043AOrcZtQ1Ah-cI-13ru1cl2W2pDDeDFdr5gnNl1FwzR8B7I8HTJ7gb9YoOtciSYvy4RaNOhqrMNOyEzS3Ngql1QNxAj6hskPOs5zd-gIc4"/>
            </div>
            <p className="text-[10px] text-cassina-gray tracking-widest mb-2">2024.05.20</p>
            <h4 className="text-sm font-semibold leading-relaxed tracking-wide group-hover:text-primary transition-colors">SOCIETY 2026 春夏コレクション</h4>
          </div>
          {/* News Item 2 */}
          <div className="group cursor-pointer">
            <div className="aspect-[16/10] overflow-hidden mb-4 bg-gray-100">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Dedar pop-up exhibition interior textiles" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmVt-O0QztagA0-rq9sqJSRJDH6rCgUt6ZMl6F2rsEiAFlnJqYe7gAKszFWaLb0BAsog_V2-pSwNtEd-envQFcfW92lRAblOAzsElDomwkdCN4dw6SESzqNgIeARcnMVLMme4z5f3r0UW_7HgAFhXXzShCnNk4yLQM8TWX0xdwA5WCL9Hgxeuv1R04kMNW0bIsg-X7bkaT_3UaVj30dkqu7aLixll1MB41lwBf1DgvjYpDUwzQzDR5REPdoJxdNDk7n_4tny-LlUQ"/>
            </div>
            <p className="text-[10px] text-cassina-gray tracking-widest mb-2">2024.05.15</p>
            <h4 className="text-sm font-semibold leading-relaxed tracking-wide group-hover:text-primary transition-colors">DEDAR ポップアップエキシビション (IXC. 青山)</h4>
          </div>
          {/* News Item 3 */}
          <div className="group cursor-pointer">
            <div className="aspect-[16/10] overflow-hidden mb-4 bg-gray-100">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="New arrivals 2024 modern chair and lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcSFmIwvVFExN8nxX5cvEMvjp2vxWU3YMkB48_t-gxf4fK6OGlyG9Hwj6E2mEG570jhAN58pvtsui2TOrAGUzNcrlqe_rRatqUuC1dNrYr3u3P_vZz8u4sBjULm5_RszOrTB7XHW8KC2eTShlTwMWuUbCDsrJus2GNYy6tdUTm2heuvUQSO3JSJ5g3EVIBYSYI2X6C7NQgZRaeeL_hImsHNnXxtPCqPzCfmjxbWe5o9mx6032x7f8MIzkU9CGj-8-jzJFaEzzmHKE"/>
            </div>
            <p className="text-[10px] text-cassina-gray tracking-widest mb-2">2024.05.10</p>
            <h4 className="text-sm font-semibold leading-relaxed tracking-wide group-hover:text-primary transition-colors">2024年 新作コレクション</h4>
          </div>
        </div>
      </section>

      {/* Product Pickup */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 flex flex-col md:flex-row gap-8">
        {/* Left: CAB TAB */}
        <div className="flex-1 group relative cursor-pointer overflow-hidden">
          <div className="aspect-[4/5] bg-gray-200">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Cab Tab architectural dining area with leather chairs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXiSwwyXeahzxdC7dqOvakVKi9yfp6qdxa7UQZz7KfOMvALeTAT6D3bIt2v0MCXgJ9umuEAh91AaM9GUQPRy7dC2aeqTdglzIg3j2d98sSDH7vtX0cYqK1L8h_vykXYugrFupDRqT7G-ntvyO_QT_VE8uPhTQTEpKoObg1OUVWIqfS-m_TgifU_szX4w9Ey10OWt1ih4LOpmIp8MSeBTKoQf4CDh3wTap1sMOZY7kAvivyePZgVM0MMagaJwBtr5jtq3hA6JihQ7A"/>
          </div>
          <div className="absolute bottom-10 left-10 text-white">
            <h3 className="text-3xl font-black tracking-tight mb-2">CAB TAB</h3>
            <p className="text-xs tracking-[0.3em] font-medium opacity-80 uppercase">建築的な美しさ</p>
          </div>
        </div>
        {/* Right: MARALUNGA */}
        <div className="flex-1 group relative cursor-pointer overflow-hidden">
          <div className="aspect-[4/5] bg-gray-200">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Maralunga blue velvet sofa in a modern minimalist room" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiKi6lZevidNsEjsSGpxC269A-cmSf1KHEtzIBW2NP9mJ50Pnv3LrEjuUjDJXK4t5jObyzCgH9tyi0T_FnijNOexsvbvconpT9dXzH6ce3tUq6ONU2Uz461HQbSv99ksy3JxYSUchRHywHfWuFDBi7ScuKSquIjxCAMMgNlZjPXLmPQ2sq1XU9TlsINYPj1NKbWzJJSIdHzCtyNjoK4wVJzrSWNM9f8N5P--AspeZrqnjr9D7zHT4PK6JandBrKuUsfOLYDpIvd_s"/>
          </div>
          <div className="absolute bottom-10 left-10 text-white">
            <h3 className="text-3xl font-black tracking-tight mb-2">MARALUNGA</h3>
            <p className="text-xs tracking-[0.3em] font-medium opacity-80 uppercase">象徴的な快適さ</p>
          </div>
        </div>
      </section>

      {/* Brand Intro (IXC) */}
      <section className="py-24 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="relative overflow-hidden bg-gray-100">
          <img className="w-full h-[600px] object-cover" alt="IXC luxury lounge with wood paneled walls and premium seating" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjSqc0zhmtyKKLlGJTMc37b6h5IFPUiZwTo0L_TRD7E6cF1LUAMJllh_U2nrs4GOrmN0B6VhABcsvlj9mxfIHZfmfuXUQRloipLn7XkCcyt5kkEsuJHlwU0N3dGyPhsFeCs4w54TDTEQJl-3RmFkBgeP4EEZUoHHNr6fz22mMhXoz_PCMyzR-fD6MkfC_GcfvoLmw2X5wdOvETX1ClVQUN6qRoy8t6k-k9s3Rka5HU8O6f7YH-13xwrbO6waZ-w9HybF-nq_1lfk8"/>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-1/2 right-12 lg:right-24 -translate-y-1/2 text-white max-w-sm">
            <h2 className="text-5xl font-black tracking-tighter mb-6">IXC.</h2>
            <p className="text-sm leading-relaxed mb-8 font-light tracking-wide">グローバルなデザインの視点を通して、日本のクラフトマンシップの真髄を洗練させる。モダンヘリテージを定義するコレクションをご体験ください。</p>
            <a className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] border-b border-white pb-2 hover:opacity-70 transition-opacity" href="#">
              詳細を見る <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      {/* Web Magazine */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1">
          <div className="aspect-[3/2] overflow-hidden">
            <img className="w-full h-full object-cover" alt="Two men discussing design in a high-end cafe lounge" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8LeIyeO0AHyvwphm1JxE33x28AchqUM9_2HEfE0Qizb4PF6aj6iA1_28Aa2QrQNZq2BFWotJaMBTuae-B-xi36qf748795WEgfgb2e7dM3rZBrE-BWNNu3C1eZzPHywAnsfIg_y70g3Z0mq_-tzdUc8Ch2gk9IE3-TaJN8QVqVDKwGj4uODT7a8B9BXB7W1iWnUDIjWtcQ93tX8GnmOhOggS_KIgOIgO9J9u7T5uufO0jk3GXMSxacLgmn7cCaXtU2eoOgdiVmBo"/>
          </div>
        </div>
        <div className="flex-1 lg:max-w-md">
          <h3 className="text-sm tracking-[0.4em] font-bold text-primary mb-4">ウェブマガジン</h3>
          <h4 className="text-3xl font-bold tracking-tight mb-6 leading-tight uppercase">クリエイティブな暮らしへの対話</h4>
          <p className="text-cassina-gray text-sm leading-relaxed mb-8">世界的なクリエイターやデザイナーへのインタビューを通して、建築、アート、そして日常生活の交差点を探求します。</p>
          <a className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] hover:text-primary" href="#">
            詳細を見る <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="relative flex flex-col md:flex-row-reverse items-center">
            <div className="w-full md:w-3/4">
              <img className="w-full h-[600px] object-cover" alt="Modern home interior with stone walls and a luxury blue sofa" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV8hDiyH-hRDgafRMCatnr4V2AiVjBxod4ZHAo6mgWCHIwDKQP0eSQsWEJtGQMN4JKCUSpfoPCmDTRELJJZcb1b68IdNhYKSf3sWzOYY5UQDCiV4D_PUjCkK7qdp5GJBVfRYXHqCkHraO3d3dvvGUfJ5Nl1KXMJtJa4zPdpcmHxi3sINNetVJzVeX1ePTnhhYD9DgJVoPn66eowZ7nX7S1-I4ovS_cXQklD2x7r64ILrlKmZag3x3yOH_owyow_yi_I4-UNVf4oG4"/>
            </div>
            <div className="bg-white p-12 md:absolute md:left-0 md:w-1/3 shadow-2xl z-10">
              <h3 className="text-xs tracking-[0.4em] font-bold text-gray-400 mb-4">プロジェクト</h3>
              <h4 className="text-2xl font-bold tracking-tight mb-6 leading-tight uppercase">オーダーメイドの建築ソリューション</h4>
              <p className="text-cassina-gray text-sm leading-relaxed mb-8">個人邸から商業空間まで、空間と家具が調和する総合的なデザインソリューションを提供します。</p>
              <a className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] hover:text-primary" href="#">
                詳細を見る <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom/Office */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 lg:order-2">
          <div className="aspect-[4/3] overflow-hidden bg-gray-100">
            <img className="w-full h-full object-cover" alt="Modern showroom office with circular designer lighting and lounge area" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA75l3iRYqk7MsjXlxcsKUncdikcySQzVrfT65YR-ekosLF7NmovusyXVbLQ5GWm91ORUwYa-jiRxPlreseTEEko45s255cJQTjQSMKR36HXd4l_NS-bjOb59Bttl9Hi6caWXgFoaGpjIc08BfoCIkEKRNvDULPlEn8SMgct_FJGQdZ-ckQrw9jq4GBLwIAPV4roKkACdKnAdOt7q5BowK9zgtki0qNDq6cygQLb_rvHbvxOjHjv2toiYDOZtOCq_ECdTuuTiPDX-g"/>
          </div>
        </div>
        <div className="flex-1 lg:max-w-md lg:order-1">
          <h3 className="text-sm tracking-[0.4em] font-bold text-gray-400 mb-4">ショールーム / オフィス</h3>
          <h4 className="text-3xl font-bold tracking-tight mb-6 leading-tight uppercase">インスピレーションを刺激するワークスペース</h4>
          <p className="text-cassina-gray text-sm leading-relaxed mb-8">創造性を刺激し、ハイエンドなオフィス環境の可能性を示す、厳選されたショールームをご覧ください。</p>
          <a className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] hover:text-primary" href="#">
            詳細を見る <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </section>

      {/* Information Sections */}
      <section className="bg-background-light py-24 border-t border-gray-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h5 className="text-xs font-black tracking-[0.2em] mb-6 uppercase">プレスリリース</h5>
            <ul className="space-y-4">
              <li className="group cursor-pointer">
                <p className="text-[10px] text-gray-400 mb-1">2024.04.12</p>
                <p className="text-xs font-medium leading-relaxed group-hover:text-primary">2024年春のカタログがデジタルダウンロード可能になりました。</p>
              </li>
              <li className="group cursor-pointer">
                <p className="text-[10px] text-gray-400 mb-1">2024.03.28</p>
                <p className="text-xs font-medium leading-relaxed group-hover:text-primary">カッシーナの一部コレクションの価格改定に関するお知らせ。</p>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-black tracking-[0.2em] mb-6 uppercase">メールニュース</h5>
            <p className="text-xs text-cassina-gray leading-relaxed mb-4">新作コレクションや限定イベントの最新情報を受け取るには、ご登録ください。</p>
            <button className="text-[10px] font-bold tracking-widest border border-cassina-dark px-6 py-3 hover:bg-cassina-dark hover:text-white transition-all uppercase">登録する</button>
          </div>
          <div>
            <h5 className="text-xs font-black tracking-[0.2em] mb-6 uppercase">採用情報</h5>
            <p className="text-xs text-cassina-gray leading-relaxed mb-4">デザインのプロフェッショナルチームに加わり、ラグジュアリーな暮らしの未来を共に形作りませんか。</p>
            <a className="text-[10px] font-bold tracking-widest border border-cassina-dark px-6 py-3 hover:bg-cassina-dark hover:text-white transition-all uppercase inline-block" href="#">応募する</a>
          </div>
          <div>
            <h5 className="text-xs font-black tracking-[0.2em] mb-6 uppercase">インフォメーション</h5>
            <ul className="space-y-3 text-[11px] font-medium text-cassina-gray">
              <li><a className="hover:text-primary" href="#">会社概要</a></li>
              <li><a className="hover:text-primary" href="#">プライバシーポリシー</a></li>
              <li><a className="hover:text-primary" href="#">利用規約</a></li>
              <li><a className="hover:text-primary" href="#">サステナビリティレポート</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cassina-dark text-white pt-24 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center mb-20">
            <h2 className="text-4xl font-black tracking-[-0.05em] uppercase mb-4">Cassina ixc.</h2>
            <div className="w-12 h-[1px] bg-gray-700"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-20 text-[10px] tracking-widest font-bold">
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">ホーム</p>
              <a className="block hover:text-primary" href="#">ニュース</a>
              <a className="block hover:text-primary" href="#">マガジン</a>
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">プロダクト</p>
              <a className="block hover:text-primary" href="#">ソファ</a>
              <a className="block hover:text-primary" href="#">チェア</a>
              <a className="block hover:text-primary" href="#">テーブル</a>
              <a className="block hover:text-primary" href="#">照明</a>
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">ブランド</p>
              <a className="block hover:text-primary" href="#">CASSINA</a>
              <a className="block hover:text-primary" href="#">IXC.</a>
              <a className="block hover:text-primary" href="#">LIVING DIVANI</a>
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">サービス</p>
              <a className="block hover:text-primary" href="#">プロジェクト</a>
              <a className="block hover:text-primary" href="#">メンテナンス</a>
              <a className="block hover:text-primary" href="#">コーディネート</a>
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">ショップ</p>
              <a className="block hover:text-primary" href="#">青山本店</a>
              <a className="block hover:text-primary" href="#">名古屋店</a>
              <a className="block hover:text-primary" href="#">大阪店</a>
              <a className="block hover:text-primary" href="#">福岡店</a>
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 mb-6 font-black">サポート</p>
              <a className="block hover:text-primary" href="#">お問い合わせ</a>
              <a className="block hover:text-primary" href="#">カタログ</a>
              <a className="block hover:text-primary" href="#">ダウンロード</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-800 gap-8">
            <div className="flex gap-8 text-gray-400">
              <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">social_leaderboard</span></a>
              <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">camera</span></a>
              <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">play_circle</span></a>
            </div>
            <p className="text-[9px] tracking-widest text-gray-500">© 2024 CASSINA IXC. LTD. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
