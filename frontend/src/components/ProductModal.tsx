import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {X,Send,Compass,HelpCircle,ShieldCheck,Tag,MapPin,Award,Package,Boxes,} from "lucide-react";
import { ProductCategory } from "../data/exportProducts";
import { Product } from "../types";
import OptimizedImage from "./OptimizedImage";
import { useLanguage } from "../lib/LanguageContext";
import { staticTranslations } from "../lib/translations";

interface ProductModalProps {
  category: ProductCategory | null;
  onClose: () => void;
  onInquiry: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ category, onClose, onInquiry }) => {
  const { lang } = useLanguage();
  const t = staticTranslations[lang] || staticTranslations.en;

   const [expandedDetailId, setExpandedDetailId] = useState<string | null>(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (category) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [category]);

  if (!category) return null;

  const catTitle = t.products?.categories?.[category.id]?.title || category.title;
  const catDesc = t.products?.categories?.[category.id]?.desc || category.description;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
          className="relative w-full max-w-5xl rounded-3xl border border-gray-200 bg-white shadow-2xl overflow-hidden flex flex-col my-auto h-[75vh] md:h-[80vh] max-h-[80vh]"
          id={`category-modal-${category.id}`}
        >
          {/* Top Golden Light Mesh */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500/70 to-transparent" />
          <div className="absolute top-0 right-0 w-80 h-80 -mr-20 -mt-20 bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Sticky Modal Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 sm:px-8 py-5 flex justify-between items-center">
            <div className="flex items-center space-x-3 text-left">
              <div className="w-10 h-10 border border-orange-500/30 rounded-xl rotate-45 flex items-center justify-center bg-orange-50 shrink-0 hidden sm:flex">
                <Compass className="-rotate-45 w-5 h-5 text-orange-500" />
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-[0.3em] text-orange-600 font-semibold uppercase block mb-0.5">
                  {t.export.division || "Agricultural Export Division"}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-gray-900 font-bold leading-tight">
                  {catTitle} {t.product.titleCatalogue || "Catalogue"}
                </h3>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="cursor-pointer p-2 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors border border-gray-200 active:scale-95"
              title={t.product.modalCloseTitle || "Close Catalogue"}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Products List Container */}
          <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8 scroll-smooth custom-scrollbar">
            
            {/* Category Intro Card inside Modal */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-gray-200 text-left">
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-4xl font-sans whitespace-pre-line">
               {category.id === "spices"
                 ? (t.product.spicesIntroduction ||
                     `At Dharaaveda Global Exim, we combine careful sourcing with controlled processing to deliver consistent quality across every shipment. Our products are processed under stringent hygiene and quality-control practices, with appropriate testing and documentation to meet applicable food-safety and export requirements.

               From whole spices and aromatic ingredients to finely milled culinary powders, we focus on preserving natural flavour, aroma, colour and nutritional quality throughout processing, packaging and transit.`)
                 : catDesc}
              </p>
            </div>

            {/* Custom Divider */}
            <div className="flex items-center space-x-3">
              <span className="text-[10px] font-mono text-orange-600 font-semibold uppercase tracking-[0.2em] shrink-0">
                {t.product.availableCargo || "Available Cargo Lots"}
              </span>
              <div className="h-px bg-orange-500/20 flex-1" />
            </div>

            {/* Products Lists */}
            <div className="space-y-10">
              {category.products.map((p, idx) => {
                const pTrans = t.products?.items?.[p.id];
                const pName = pTrans?.name || p.name;
                const pDesc = pTrans?.desc || p.description;
                const pDetails = {
                  ...p.details,
                  ...(pTrans?.details || {}),
                };
                const pPricing = pTrans?.pricing || p.pricing;
                const pOrigin = pTrans?.spec?.origin || p.specifications.origin;
                const pPurity = pTrans?.spec?.purity || p.specifications.purity;
                const pGrade = pTrans?.spec?.grade || p.specifications.grade;
                const pPackaging = pTrans?.spec?.packaging || p.specifications.packaging;
               const pAvailableForms =
                 (pTrans?.spec as { availableForms?: string[] } | undefined)?.availableForms ||
                 p.specifications.availableForms ||
                 [];
                const pMinOrder = pTrans?.spec?.minOrder || p.specifications.minOrder;

                return (
                  <div
                    key={p.id}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 rounded-2xl p-5 sm:p-6 bg-white border border-gray-200 hover:border-orange-300 hover:shadow-lg shadow-sm transition-all duration-300"
                  >
                    {/* Left Column: Product Image */}
                    <div className="md:col-span-4 aspect-[4/3] md:aspect-auto md:h-52 rounded-xl overflow-hidden relative border border-gray-100 bg-slate-50 group">
                      <OptimizedImage
                        src={p.images[0]}
                        alt={pName}
                        width={400}
                        height={300}
                        aspectRatio="4/3"
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                      <div className="absolute top-2 left-2 bg-white border border-orange-500/20 px-2 py-1 rounded text-[8px] font-mono tracking-wider text-orange-500">
                       {t.product.metadataOrigin || "ORIGIN"} {idx + 1}
                      </div>
                    </div>

                    {/* Right Column: Key details */}
                    <div className="md:col-span-8 flex flex-col justify-between space-y-4 text-left">
                       <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-2">
                          <h4 className="font-serif text-lg sm:text-xl text-gray-900 font-bold tracking-wide group-hover:text-orange-600 transition-colors">
                            {pName}
                          </h4>
                          <div className="flex items-center space-x-1 font-mono text-[9px] text-gray-600 bg-slate-50 border border-gray-200 px-2.5 py-1 rounded-full">
                            <Tag className="w-3 h-3 text-orange-500 shrink-0" />
                            <span>{t.product.minOrder || "Min Order"}: {pMinOrder}</span>
                          </div>
                        </div>
                       <div className="text-xs text-gray-600 leading-relaxed">
                         <p className="whitespace-pre-line">
                           {pDesc}
                         </p>

                         {[
                           {
                             id: "about",
                            title: t.product.aboutProduct || "About the Product",
                             content: pDetails?.about,
                           },
                       {
                         id: "applications",
                         title: t.product.applications || "Applications",
                         content: pDetails?.applications,
                       },
                       {
                         id: "keyFeatures",
                        title: t.product.keyFeatures || "Key Features",
                         content: pDetails?.keyFeatures,
                       },
                       {
                         id: "shelfLifeStorage",
                         title: t.product.shelfLifeStorage || "Shelf Life & Storage",
                         content: pDetails?.shelfLifeStorage,
                       },
                       {
                         id: "storage",
                         title: t.product.storage || "Storage",
                         content: pDetails?.storage,
                       },
                           {
                             id: "availableCurcuminGrades",
                             title: t.product.availableCurcuminGrades || "Available Curcumin Grades",
                             content: pDetails?.availableCurcuminGrades,
                           },
                           {
                             id: "qualityTesting",
                             title: t.product.qualityTesting || "Quality & Lab Testing",
                             content: pDetails?.qualityTesting,
                           },
                           {
                             id: "benefitsHighCurcumin",
                             title: t.product.benefitsHighCurcumin || "Benefits of High-Curcumin Turmeric",
                             content: pDetails?.benefitsHighCurcumin,
                           },
                           {
                             id: "gradeApplications",
                             title: t.product.gradeApplications || "Grade & Applications",
                             content: pDetails?.gradeApplications,
                           },
                       {
                         id: "benefits",
                         title: t.product.benefits || "Benefits",
                         content: pDetails?.benefits,
                       },
                         ]
                           .filter((section) => section.content)
                           .map((section) => {
                             const detailId = `${p.id}-${section.id}`;
                             const isExpanded = expandedDetailId === detailId;

                             return (
                               <div key={detailId} className="mt-4">
                                 <h5 className="font-semibold text-gray-800 mb-1">
                                   {section.title}
                                 </h5>

                                 <p
                                   className={
                                     isExpanded
                                       ? "whitespace-pre-line"
                                       : "whitespace-pre-line line-clamp-3"
                                   }
                                 >
                                   {section.content}
                                 </p>

                                 <button
                                   type="button"
                                   onClick={() =>
                                     setExpandedDetailId(
                                       isExpanded ? null : detailId
                                     )
                                   }
                                   className="mt-1 text-orange-600 font-medium hover:underline"
                                 >
                                   {isExpanded ? (t.product.less || "Less") : (t.product.more || "More")}
                                 </button>
                               </div>
                             );
                           })}
                       </div>
                      </div>

                      {/* Metadata specs table */}
                      <div className="p-5 sm:p-6 bg-slate-50/70 rounded-2xl border border-gray-200 shadow-sm text-sm text-gray-700">

                        {/* Top Specifications */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-gray-200">

                          <div>
                            <div className="flex items-center gap-2 h-6 mb-2">
                               <span className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                                  <MapPin className="w-4 h-4 text-orange-500" />
                                </span>
                              <span className="uppercase text-gray-700 text-sm font-bold tracking-widest">
                                {t.product.metadataOrigin || "ORIGIN"}
                              </span>
                            </div>
                            <div className="space-y-1 text-xs leading-5 text-gray-800 font-mono">
                              {pOrigin
                                .split("•")
                                .map((item) => item.trim())
                                .filter(Boolean)
                                .map((item, index) => (
                                  <div key={index}>• {item}</div>
                                ))}
                            </div>
                          </div>

                          <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                                <ShieldCheck className="w-4 h-4 text-orange-500" />
                              </span>
                              <span className="uppercase text-gray-700 text-sm font-bold tracking-widest">
                                {t.product.metadataPurity || "PURITY"}
                              </span>
                            </div>
                           <div className="space-y-1 text-xs leading-5 text-gray-800 font-mono">
                             {pPurity
                               .split("•")
                               .map((item) => item.trim())
                               .filter(Boolean)
                               .map((item, index) => (
                                 <div key={index}>• {item}</div>
                               ))}
                           </div>
                          </div>

                          <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                                <Award className="w-4 h-4 text-orange-500" />
                              </span>
                              <span className="uppercase text-gray-700 text-sm font-bold tracking-widest">
                                {t.product.metadataGrade || "GRADE"}
                              </span>
                            </div>
                            <div className="space-y-1 text-xs leading-5 text-gray-800 font-mono">
                              {pGrade
                                .split("•")
                                .map((item) => item.trim())
                                .filter(Boolean)
                                .map((item, index) => (
                                  <div key={index}>• {item}</div>
                                ))}
                            </div>
                          </div>

                        </div>

                        {/* Available Forms & Packaging */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-6">

                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                                <Boxes className="w-4 h-4 text-orange-500" />
                              </span>
                              <span className="uppercase text-gray-700 text-sm font-bold tracking-widest">
                              {t.product.availableForms || "AVAILABLE FORMS"}
                              </span>
                            </div>

                            <div className="space-y-1 text-xs leading-5 text-gray-800 font-mono">
                              {pAvailableForms.map((form) => (
                                <div key={form}>• {form}</div>
                              ))}
                            </div>
                          </div>

                          <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                                <Package className="w-4 h-4 text-orange-500" />
                              </span>
                              <span className="uppercase text-gray-700 text-sm font-bold tracking-widest">
                                {t.product.metadataPackaging || "PACKAGING"}
                              </span>
                            </div>

                            <div className="space-y-1 text-xs leading-5 text-gray-800 font-mono">
                              {pPackaging
                                .split("•")
                                .map((item) => item.trim())
                                .filter(Boolean)
                                .map((item, index) => (
                                  <div key={index}>• {item}</div>
                                ))}
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* Action Footer */}
                      <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                            {t.product.pricingModel || "Pricing Model"}
                          </span>
                          <span className="font-mono font-bold text-orange-600">{pPricing}</span>
                        </div>
                        <button
                          onClick={() => onInquiry(p)}
                          className="cursor-pointer flex items-center space-x-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all duration-300 rounded shadow-md shadow-orange-500/10">
                          <Send className="w-3.5 h-3.5" />
                          <span>{t.product.sendInquiry || "Send Inquiry / Quote"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Modal Footer */}
          <div className="sticky bottom-0 bg-slate-50 border-t border-gray-200 px-6 py-4 flex justify-between items-center text-xs">
            <div className="flex items-center space-x-1.5 text-[9px] font-mono text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{t.product.apedaCompliant || "APEDA Compliant Export Cargo Standard"}</span>
            </div>
            <button
              onClick={onClose}
              className="cursor-pointer text-gray-500 hover:text-gray-900 font-mono text-[10px] uppercase tracking-wider transition-colors hover:underline"
            >
              {t.product.close || "Close"}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductModal;
