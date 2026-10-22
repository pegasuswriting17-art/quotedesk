import React, { useState, useMemo } from 'react';
import {
  SERVICES,
  PLATFORMS,
  ROYALTY_LINES,
  WEBSITE_COMPONENTS,
  BUNDLES,
  OBJECTIONS,
  OBJECTION_CONDITIONS,
  SECONDARY_LEVERS,
  PAYMENT_CONDITIONS,
} from './data';
import {
  ArrowDown,
  Printer,
  RotateCcw,
  Eye,
  EyeOff,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
} from 'lucide-react';

const TABS = [
  'Production',
  'Platforms',
  'Royalties',
  'Website',
  'Own channel',
  'Comparison',
  'Negotiation',
];

const TRIM_SPECS: Record<string, [number, number, number]> = {
  '5x8': [5, 8, 250],
  '5.25x8': [5.25, 8, 270],
  '5.5x8.5': [5.5, 8.5, 300],
  '6x9': [6, 9, 340],
  '8.5x11': [8.5, 11, 520],
};

export default function App() {
  // Navigation & View Mode
  const [activeTab, setActiveTab] = useState(0);
  const [clientView, setClientView] = useState(false);

  // General Assumptions
  const [cur, setCur] = useState('$');
  const [bookType, setBookType] = useState<'n' | 'f'>('n');
  const [wordCount, setWordCount] = useState(60000);
  const [pagesToGhostwrite, setPagesToGhostwrite] = useState<number | null>(null);
  const [rushDelivery, setRushDelivery] = useState(false);
  const [rushSurchargePct, setRushSurchargePct] = useState(25);

  // Book Specs
  const [trimSize, setTrimSize] = useState('6x9');
  const [paper, setPaper] = useState<'w' | 'c'>('w');
  const [wordsPerPage, setWordsPerPage] = useState<number | null>(null);
  const [matterPages, setMatterPages] = useState(12);

  // Services State: map of id -> { enabled: boolean, qty: number, price: number, cost: number }
  const [servicesState, setServicesState] = useState<Record<string, { enabled: boolean; qty?: number; price?: number; cost?: number }>>({});

  // Platforms State: map of id -> { enabled: boolean, markets: number, audience: number }
  const [platformsState, setPlatformsState] = useState<Record<string, { enabled: boolean; markets?: number; audience?: number }>>({});
  const [overlapPct, setOverlapPct] = useState(35);
  const [globalFormatPrices, setGlobalFormatPrices] = useState({
    ebook: 7.99,
    paperback: 17.99,
    hardcover: 27.99,
    audiobook: 19.95,
  });

  // Royalties State: map of id -> { listPrice?: number, costPct?: number, printCost?: number, fees?: number, units?: number }
  const [royaltyLinesState, setRoyaltyLinesState] = useState<Record<string, any>>({});
  const [scLo, setScLo] = useState(50);
  const [scHi, setScHi] = useState(150);
  const [revUpfront, setRevUpfront] = useState(40);
  const [revPegasusA, setRevPegasusA] = useState(50);
  const [revPegasusB, setRevPegasusB] = useState(25);

  // Website State
  const [webTier, setWebTier] = useState(0);
  const [includeWebsite, setIncludeWebsite] = useState(false);
  const [webComponentsState, setWebComponentsState] = useState<Record<string, { enabled: boolean; price?: number; cost?: number }>>({});
  const [webVisitors, setWebVisitors] = useState(500);
  const [visitorToSubPct, setVisitorToSubPct] = useState(3);
  const [existingSubs, setExistingSubs] = useState(0);
  const [valuePerSub, setValuePerSub] = useState(2);
  const [emailConvPct, setEmailConvPct] = useState(2);
  const [avgOrderVal, setAvgOrderVal] = useState(19.99);

  // Own Channel State
  const [directOrders, setDirectOrders] = useState(100);
  const [booksPerOrder, setBooksPerOrder] = useState(1.2);
  const [directPaperbackPrice, setDirectPaperbackPrice] = useState(19.99);
  const [directEbookPrice, setDirectEbookPrice] = useState(7.99);
  const [shippingCharged, setShippingCharged] = useState(4.99);
  const [customPrintCost, setCustomPrintCost] = useState<number | null>(null);
  const [pkgCost, setPkgCost] = useState(0.85);
  const [pkgWeightOz, setPkgWeightOz] = useState(3);
  const [fulfillment, setFulfillment] = useState<'s' | '3'>('s');
  const [postageBase, setPostageBase] = useState(3.25);
  const [postagePerOz, setPostagePerOz] = useState(0.15);
  const [packingMins, setPackingMins] = useState(6);
  const [packingHourlyRate, setPackingHourlyRate] = useState(15);
  const [whPickPack, setWhPickPack] = useState(3.25);
  const [whStorage, setWhStorage] = useState(25);
  const [storeMonthlyFee, setStoreMonthlyFee] = useState(39);
  const [cardPct, setCardPct] = useState(2.9);
  const [cardFlat, setCardFlat] = useState(0.3);
  const [bundlesState, setBundlesState] = useState<Record<number, { price?: number; cost?: number }>>({});
  const [backendReaders, setBackendReaders] = useState(100);
  const [readerToClientPct, setReaderToClientPct] = useState(1);
  const [clientValue, setClientValue] = useState(3000);

  // Comparison State
  const [authorHourlyRate, setAuthorHourlyRate] = useState(60);
  const [freelancerHours, setFreelancerHours] = useState(25);
  const [pegasusHours, setPegasusHours] = useState(8);
  const [freelancerSetupHours, setFreelancerSetupHours] = useState(0);
  const [pegasusSetupHours, setPegasusSetupHours] = useState(0);
  const [reworkFreelancerPct, setReworkFreelancerPct] = useState(10);
  const [reworkPegasusPct, setReworkPegasusPct] = useState(2);
  const [delayWeeksFreelancer, setDelayWeeksFreelancer] = useState(4);
  const [delayWeeksPegasus, setDelayWeeksPegasus] = useState(0);
  const [delayedWeekVal, setDelayedWeekVal] = useState(0);
  const [softwareFreelancer, setSoftwareFreelancer] = useState(240);
  const [softwarePegasus, setSoftwarePegasus] = useState(0);
  const [customDIYInvoices, setCustomDIYInvoices] = useState<Record<string, number | null>>({});

  // Negotiation State
  const [objectionIdx, setObjectionIdx] = useState(0);
  const [conditionIdx, setConditionIdx] = useState(0);
  const [secondaryIdx, setSecondaryIdx] = useState(0);
  const [depositPct, setDepositPct] = useState(40);
  const [midpointPct, setMidpointPct] = useState(30);
  const [termsBonusRate, setTermsBonusRate] = useState(0.2);
  const [minMarginPct, setMinMarginPct] = useState(35);
  const [clientRequestedDiscountPct, setClientRequestedDiscountPct] = useState(0);
  const [manualOverridePct, setManualOverridePct] = useState(0);
  const [pricePathCap, setPricePathCap] = useState(6);
  const [tier0Limit, setTier0Limit] = useState(2000);
  const [tier1Limit, setTier1Limit] = useState(5000);
  const [tier2Limit, setTier2Limit] = useState(10000);
  const [customCondDiscount, setCustomCondDiscount] = useState<Record<string, number>>({});
  const [customSecDiscount, setCustomSecDiscount] = useState<Record<string, number>>({});
  const [generatedResponse, setGeneratedResponse] = useState('');

  // Currency helpers
  const f = (n: number) => (n < 0 ? '-' : '') + cur + Math.round(Math.abs(n)).toLocaleString('en-US');
  const f2 = (n: number) => (n < 0 ? '-' : '') + cur + Math.abs(n).toFixed(2);
  const N = (n: number) => Math.round(n).toLocaleString('en-US');

  // Book Specs Calculations
  const computedSpecs = useMemo(() => {
    const t = TRIM_SPECS[trimSize] || [6, 9, 340];
    const wpp = wordsPerPage ?? t[2];
    const pages = Math.ceil((wordCount / Math.max(wpp, 1) + matterPages) / 2) * 2;
    const isCream = paper === 'c';
    const th = pages * (isCream ? 0.0025 : 0.002252);
    const sq = 0.00064516;
    const g =
      (pages / 2) * t[0] * t[1] * sq * (isCream ? 80 : 75) +
      (2 * t[0] + th) * t[1] * sq * 250;
    const oz = g / 28.35;
    const vol = t[0] * t[1] * th;
    return { pages, oz, vol, th, t, g };
  }, [trimSize, paper, wordsPerPage, wordCount, matterPages]);

  // Production Calculations
  const computedProduction = useMemo(() => {
    const isFiction = bookType === 'f';
    const rushMultiplier = rushDelivery ? 1 + rushSurchargePct / 100 : 1;
    const defaultPg = pagesToGhostwrite ?? Math.round(wordCount / 250);

    let totalPrice = 0;
    let totalCost = 0;
    let ownChannelSetupPrice = 0;
    const categoryPrices: Record<string, number> = {};
    const categoryFreelance: Record<string, number> = {};

    const serviceRows = SERVICES.map((s) => {
      const state = servicesState[s.id] || {};
      const isEnabled = state.enabled ?? true;
      const defaultQty =
        s.unit === 'page' ? defaultPg : s.unit === '1k' ? +(wordCount / 1000).toFixed(1) : 1;
      const qty = state.qty ?? defaultQty;
      const pricePerUnit = state.price ?? s.price;
      const costPerUnit = state.cost ?? s.cost;

      const fictionMultiplier = s.id === 'gw' && isFiction ? 1.25 : 1;
      const linePrice = isEnabled ? qty * pricePerUnit * fictionMultiplier * rushMultiplier : 0;
      const lineCost = isEnabled ? qty * costPerUnit * fictionMultiplier : 0;
      const lineMargin = linePrice - lineCost;

      totalPrice += linePrice;
      totalCost += lineCost;

      if (s.id === 'dc') ownChannelSetupPrice = linePrice;

      if (isEnabled) {
        categoryPrices[s.category] = (categoryPrices[s.category] || 0) + linePrice;
        categoryFreelance[s.category] =
          (categoryFreelance[s.category] || 0) + s.freelanceCost * qty * fictionMultiplier;
      }

      return {
        ...s,
        isEnabled,
        qty,
        pricePerUnit,
        costPerUnit,
        linePrice,
        lineCost,
        lineMargin,
      };
    });

    const margin = totalPrice - totalCost;
    const marginPct = totalPrice > 0 ? Math.round((margin / totalPrice) * 100) : 0;

    return {
      totalPrice,
      totalCost,
      margin,
      marginPct,
      serviceRows,
      ownChannelSetupPrice,
      categoryPrices,
      categoryFreelance,
    };
  }, [bookType, rushDelivery, rushSurchargePct, wordCount, pagesToGhostwrite, servicesState]);

  // Website Calculations
  const computedWebsite = useMemo(() => {
    let totalPrice = 0;
    let totalCost = 0;
    let marketRangeMin = 0;
    let marketRangeMax = 0;

    const componentRows = WEBSITE_COMPONENTS.map((w) => {
      const state = webComponentsState[w.id] || {};
      const defaultEnabled = w.tier <= webTier;
      const isEnabled = state.enabled ?? defaultEnabled;
      const price = state.price ?? w.price;
      const cost = state.cost ?? w.cost;

      if (isEnabled) {
        totalPrice += price;
        totalCost += cost;
        marketRangeMin += w.marketMin;
        marketRangeMax += w.marketMax;
      }

      return {
        ...w,
        isEnabled,
        price,
        cost,
      };
    });

    const margin = totalPrice - totalCost;
    const marginPct = totalPrice > 0 ? Math.round((margin / totalPrice) * 100) : 0;

    // Email metrics
    const newSubsMo = (webVisitors * visitorToSubPct) / 100;
    const newSubsYr = newSubsMo * 12;
    const totalSubs = existingSubs + newSubsYr;
    const estimatedListVal = totalSubs * valuePerSub;
    const estimatedEmailRev = totalSubs * (emailConvPct / 100) * avgOrderVal;

    return {
      totalPrice,
      totalCost,
      margin,
      marginPct,
      marketRangeMin,
      marketRangeMax,
      componentRows,
      newSubsMo,
      newSubsYr,
      totalSubs,
      estimatedListVal,
      estimatedEmailRev,
    };
  }, [
    webTier,
    webComponentsState,
    webVisitors,
    visitorToSubPct,
    existingSubs,
    valuePerSub,
    emailConvPct,
    avgOrderVal,
  ]);

  // Combined Package Price & Cost
  const totalPackagePrice = computedProduction.totalPrice + (includeWebsite ? computedWebsite.totalPrice : 0);
  const totalPackageCost = computedProduction.totalCost + (includeWebsite ? computedWebsite.totalCost : 0);

  // Own Channel Economics
  const computedOwnChannel = useMemo(() => {
    const u = Math.max(booksPerOrder, 0.01);
    const defaultPrintCost = +(1 + 0.012 * computedSpecs.pages).toFixed(2);
    const printCostPerCopy = customPrintCost ?? defaultPrintCost;

    const isWarehouse = fulfillment === '3';
    const totalWeightOz = computedSpecs.oz * u + pkgWeightOz;
    const shipping = postageBase + postagePerOz * totalWeightOz;
    const packLabor = isWarehouse ? whPickPack : (packingMins / 60) * packingHourlyRate;
    const printing = printCostPerCopy * u;
    const revenue = directPaperbackPrice * u + shippingCharged;
    const processingFee = (revenue * cardPct) / 100 + cardFlat;
    const platformFeeAlloc = directOrders > 0 ? (storeMonthlyFee + (isWarehouse ? whStorage : 0)) / directOrders : 0;

    const totalCostPerOrder = printing + pkgCost + shipping + packLabor + platformFeeAlloc + processingFee;
    const profitPerOrder = revenue - totalCostPerOrder;
    const profitPerCopy = profitPerOrder / u;
    const monthlyDirectProfit = profitPerOrder * directOrders;

    const profitMarginPct = revenue > 0 ? Math.round((profitPerOrder / revenue) * 100) : 0;
    const monthlyRevenue = revenue * directOrders;
    const monthlyTotalCosts = totalCostPerOrder * directOrders;
    const backendClientsMo = +(backendReaders * (readerToClientPct / 100)).toFixed(1);
    const backendMonthlyRevenue = backendReaders * (readerToClientPct / 100) * clientValue;
    const backendAnnualRevenue = backendMonthlyRevenue * 12;

    return {
      u,
      printCostPerCopy,
      revenue,
      printing,
      packaging: pkgCost,
      shipping,
      packLabor,
      platformFeeAlloc,
      processingFee,
      totalCostPerOrder,
      profitPerOrder,
      profitPerCopy,
      monthlyDirectProfit,
      profitMarginPct,
      monthlyRevenue,
      monthlyTotalCosts,
      totalWeightOz: totalWeightOz.toFixed(1),
      backendClientsMo,
      backendMonthlyRevenue,
      backendAnnualRevenue,
    };
  }, [
    booksPerOrder,
    customPrintCost,
    computedSpecs.pages,
    computedSpecs.oz,
    fulfillment,
    pkgWeightOz,
    postageBase,
    postagePerOz,
    whPickPack,
    packingMins,
    packingHourlyRate,
    directPaperbackPrice,
    shippingCharged,
    cardPct,
    cardFlat,
    directOrders,
    storeMonthlyFee,
    whStorage,
    pkgCost,
    backendReaders,
    readerToClientPct,
    clientValue,
  ]);

  // Platforms Selection & Exposure
  const computedPlatforms = useMemo(() => {
    let activatedCount = 0;
    let totalAudience = 0;
    let maxMarkets = 0;
    const formatsSet = new Set<string>();

    const rows = PLATFORMS.map((p) => {
      const state = platformsState[p.id] || {};
      const isEnabled = state.enabled ?? p.defaultActive;
      const markets = state.markets ?? p.markets;
      const audience = state.audience ?? p.audience;

      if (isEnabled) {
        activatedCount++;
        totalAudience += audience;
        maxMarkets = Math.max(maxMarkets, markets);
        p.formats.split('/').forEach((f) => formatsSet.add(f.trim()));
      }

      return {
        ...p,
        isEnabled,
        markets,
        audience,
      };
    });

    const adjustedExposure = totalAudience * (1 - overlapPct / 100);

    return {
      rows,
      activatedCount,
      totalAudience,
      maxMarkets,
      formatsList: Array.from(formatsSet).join(', ') || 'none',
      adjustedExposure,
    };
  }, [platformsState, overlapPct]);

  // Royalties Calculations
  const computedRoyalties = useMemo(() => {
    const defaultPrintCost = +(1 + 0.012 * computedSpecs.pages).toFixed(2);
    let totalMonthlyRoyalty = 0;
    let totalUnits = 0;
    let totalNetRevenue = 0;
    let totalListRevenue = 0;
    let kdpPaperbackNet = 0;

    const sourceBreakdown: Record<string, number> = {
      kdp: 0,
      apple: 0,
      google: 0,
      kobo: 0,
      other: 0,
      web: 0,
    };

    const lines = ROYALTY_LINES.map((l) => {
      const isPlatformActive = computedPlatforms.rows.find((p) => p.id === l.platformId)?.isEnabled ?? true;
      const state = royaltyLinesState[l.id] || {};

      let listPrice: number;
      let netPerUnit: number;
      let unitsPerMonth: number;
      let costPct: number;
      let printCost: number;
      let fees: number;

      if (l.id === 'wbp') {
        listPrice = directPaperbackPrice;
        costPct = 0;
        printCost = computedOwnChannel.printCostPerCopy;
        fees = 0;
        netPerUnit = computedOwnChannel.profitPerCopy;
        unitsPerMonth = Math.round(directOrders * computedOwnChannel.u);
      } else {
        listPrice = state.listPrice ?? l.defaultListPrice;
        printCost = l.type === 'p' ? state.printCost ?? defaultPrintCost : 0;
        costPct = state.costPct ?? l.defaultPlatformCostPct;
        fees = state.fees ?? l.defaultFees;
        netPerUnit = listPrice - printCost - (listPrice * costPct) / 100 - fees;
        unitsPerMonth = state.units ?? l.defaultUnits;
      }

      if (l.id === 'kdpp') kdpPaperbackNet = netPerUnit;

      const monthlyRoyalty = isPlatformActive ? netPerUnit * unitsPerMonth : 0;
      const annualRoyalty = monthlyRoyalty * 12;
      const retentionPct = listPrice > 0 ? Math.round((netPerUnit / listPrice) * 100) : 0;

      if (isPlatformActive) {
        totalMonthlyRoyalty += monthlyRoyalty;
        totalUnits += unitsPerMonth;
        totalNetRevenue += netPerUnit * unitsPerMonth;
        totalListRevenue += listPrice * unitsPerMonth;

        if (l.platformId in sourceBreakdown) {
          sourceBreakdown[l.platformId] += monthlyRoyalty;
        } else {
          sourceBreakdown.other += monthlyRoyalty;
        }
      }

      return {
        ...l,
        isPlatformActive,
        listPrice,
        costPct,
        printCost,
        fees,
        netPerUnit,
        unitsPerMonth,
        monthlyRoyalty,
        annualRoyalty,
        retentionPct,
      };
    });

    const blendedNet = totalUnits > 0 ? totalNetRevenue / totalUnits : 0;
    const avgRetention = totalListRevenue > 0 ? Math.round((totalNetRevenue / totalListRevenue) * 100) : 0;

    // Breakeven
    const breakevenUnits = blendedNet > 0 ? Math.round(totalPackagePrice / blendedNet) : 0;
    const breakevenMonths = totalUnits > 0 && blendedNet > 0 ? +(breakevenUnits / totalUnits).toFixed(1) : 0;

    // Revenue share alternative
    const upfrontFrac = revUpfront / 100;
    const recoupFrac = revPegasusA / 100;
    const frontedAmount = totalPackagePrice * (1 - upfrontFrac);
    const authorBreakevenRevShare =
      blendedNet > 0 && recoupFrac < 1
        ? Math.round((totalPackagePrice * upfrontFrac) / (blendedNet * (1 - recoupFrac)))
        : 0;
    const pegasusRecoupRevShare =
      blendedNet > 0 && recoupFrac > 0 ? Math.round(frontedAmount / (blendedNet * recoupFrac)) : 0;

    return {
      lines,
      totalMonthlyRoyalty,
      totalAnnualRoyalty: totalMonthlyRoyalty * 12,
      totalUnits,
      blendedNet,
      avgRetention,
      sourceBreakdown,
      kdpPaperbackNet,
      breakevenUnits,
      breakevenMonths,
      frontedAmount,
      authorBreakevenRevShare,
      pegasusRecoupRevShare,
    };
  }, [
    computedSpecs.pages,
    computedPlatforms.rows,
    royaltyLinesState,
    directPaperbackPrice,
    computedOwnChannel,
    directOrders,
    totalPackagePrice,
    revUpfront,
    revPegasusA,
  ]);

  // Comparison Calculations
  const computedComparison = useMemo(() => {
    const cf = computedProduction.categoryFreelance;
    const defaultWriting = (cf.Ghostwriting || 0) + (cf.Editing || 0);
    const defaultCover = cf.Covers || 0;
    const defaultFormatting = cf.Formatting || 0;
    const defaultSetup = cf.Setup || 0;
    const defaultWebsite = includeWebsite ? computedWebsite.totalPrice * 0.8 : 0;

    const writing = customDIYInvoices.c_w ?? defaultWriting;
    const cover = customDIYInvoices.c_c ?? defaultCover;
    const formatting = customDIYInvoices.c_f ?? defaultFormatting;
    const setup = customDIYInvoices.c_u ?? defaultSetup;
    const website = customDIYInvoices.c_s ?? defaultWebsite;

    const freelancerInvoices = writing + cover + formatting + setup + website;
    const pegasusInvoices = totalPackagePrice;

    const totalFreelancerHours = freelancerHours + freelancerSetupHours;
    const totalPegasusHours = pegasusHours + pegasusSetupHours;

    const mgmtFreelancer = totalFreelancerHours * authorHourlyRate;
    const mgmtPegasus = totalPegasusHours * authorHourlyRate;

    const reworkFreelancer = (freelancerInvoices * reworkFreelancerPct) / 100;
    const reworkPegasus = (pegasusInvoices * reworkPegasusPct) / 100;

    const delayFreelancer = delayWeeksFreelancer * delayedWeekVal;
    const delayPegasus = delayWeeksPegasus * delayedWeekVal;

    const totalDIYCost =
      freelancerInvoices + mgmtFreelancer + reworkFreelancer + delayFreelancer + softwareFreelancer;
    const totalPegasusCost =
      pegasusInvoices + mgmtPegasus + reworkPegasus + delayPegasus + softwarePegasus;

    const commercialAdvantage = totalDIYCost - totalPegasusCost;
    const hoursSaved = totalFreelancerHours - totalPegasusHours;
    const valueOfHoursSaved = hoursSaved * authorHourlyRate;
    const breakevenRate =
      hoursSaved > 0
        ? (pegasusInvoices - freelancerInvoices * (1 + reworkFreelancerPct / 100)) / hoursSaved
        : 0;

    return {
      freelancerInvoices,
      pegasusInvoices,
      mgmtFreelancer,
      mgmtPegasus,
      reworkFreelancer,
      reworkPegasus,
      delayFreelancer,
      delayPegasus,
      softwareFreelancer,
      softwarePegasus,
      totalDIYCost,
      totalPegasusCost,
      commercialAdvantage,
      hoursSaved,
      valueOfHoursSaved,
      breakevenRate,
    };
  }, [
    computedProduction.categoryFreelance,
    includeWebsite,
    computedWebsite.totalPrice,
    customDIYInvoices,
    totalPackagePrice,
    freelancerHours,
    freelancerSetupHours,
    pegasusHours,
    pegasusSetupHours,
    authorHourlyRate,
    reworkFreelancerPct,
    reworkPegasusPct,
    delayWeeksFreelancer,
    delayWeeksPegasus,
    delayedWeekVal,
    softwareFreelancer,
    softwarePegasus,
  ]);

  // Direct Channel Advantage
  const directAdvantagePerCopy = computedOwnChannel.profitPerCopy - computedRoyalties.kdpPaperbackNet;
  const directAdvantagePerMonth = directAdvantagePerCopy * directOrders * computedOwnChannel.u;

  // Negotiation Levers & Deal Outcome
  const computedNegotiation = useMemo(() => {
    const activeObjection = OBJECTIONS[objectionIdx] || OBJECTIONS[0];
    const conditionList = OBJECTION_CONDITIONS[objectionIdx] || PAYMENT_CONDITIONS;
    const secondaryList = SECONDARY_LEVERS[objectionIdx] || PAYMENT_CONDITIONS;

    const activeCondition = conditionList[conditionIdx] || conditionList[0];
    const activeSecondary = secondaryList[secondaryIdx] || secondaryList[0];

    const baseDiscount =
      customCondDiscount[`${objectionIdx}_${conditionIdx}`] ?? activeCondition.discountPct;
    const secondaryDiscount =
      customSecDiscount[`${objectionIdx}_${secondaryIdx}`] ?? activeSecondary.discountPct;

    const rushAdd =
      objectionIdx === 3 && conditionIdx >= 4 && !rushDelivery
        ? (computedProduction.totalPrice * rushSurchargePct) / 100
        : 0;

    const quoteAmount = totalPackagePrice + rushAdd;

    // Size Bonus
    const sizeBonus =
      quoteAmount < tier0Limit ? 0 : quoteAmount <= tier1Limit ? 0.5 : 1;

    const termsBonus =
      objectionIdx === 2 ? (Math.max(0, depositPct - 50) / 10) * termsBonusRate : 0;
    const dynamicAdjustment = (objectionIdx === 0 ? sizeBonus : termsBonus) + secondaryDiscount * 0.5;

    let calculatedDiscount = baseDiscount + dynamicAdjustment;
    if (objectionIdx === 3 && conditionIdx >= 4) calculatedDiscount = 0;
    if (manualOverridePct > 0) calculatedDiscount = manualOverridePct;
    else if (objectionIdx === 0) calculatedDiscount = Math.min(calculatedDiscount, pricePathCap);

    // Tier Cap
    const tierCap =
      quoteAmount < tier0Limit ? 5 : quoteAmount < tier1Limit ? 7 : quoteAmount < tier2Limit ? 9 : 12;

    const floorPrice = totalPackageCost / (1 - minMarginPct / 100);
    const maxSafeDiscountPct =
      quoteAmount > 0 ? Math.max(((quoteAmount - floorPrice) / quoteAmount) * 100, 0) : 0;

    const appliedDiscountPct = Math.max(
      Math.min(calculatedDiscount, tierCap, maxSafeDiscountPct),
      0
    );
    const discountAmount = (quoteAmount * appliedDiscountPct) / 100;
    const finalPayable = quoteAmount - discountAmount;
    const remainingBudget = finalPayable - floorPrice;
    const finalMarginPct =
      finalPayable > 0 ? Math.round(((finalPayable - totalPackageCost) / finalPayable) * 100) : 0;

    // Status Determination
    const breaksFloor = clientRequestedDiscountPct > maxSafeDiscountPct + 1e-9 || maxSafeDiscountPct <= 0;
    const isTrimmed = calculatedDiscount > appliedDiscountPct + 1e-9;
    const isNearFloor = finalPayable < floorPrice * 1.05;
    const status: 'ok' | 'am' | 'bad' = breaksFloor
      ? 'bad'
      : isTrimmed || isNearFloor || clientRequestedDiscountPct > appliedDiscountPct + 1e-9
      ? 'am'
      : 'ok';

    return {
      activeObjection,
      activeCondition,
      activeSecondary,
      baseDiscount,
      dynamicAdjustment,
      appliedDiscountPct,
      quoteAmount,
      discountAmount,
      finalPayable,
      floorPrice,
      remainingBudget,
      finalMarginPct,
      tierCap,
      status,
      rushAdd,
    };
  }, [
    objectionIdx,
    conditionIdx,
    secondaryIdx,
    customCondDiscount,
    customSecDiscount,
    rushDelivery,
    computedProduction.totalPrice,
    rushSurchargePct,
    totalPackagePrice,
    totalPackageCost,
    tier0Limit,
    tier1Limit,
    tier2Limit,
    depositPct,
    termsBonusRate,
    manualOverridePct,
    pricePathCap,
    minMarginPct,
    clientRequestedDiscountPct,
  ]);

  // Handle Response Generation
  const handleGenerateResponse = () => {
    const x = +computedNegotiation.appliedDiscountPct.toFixed(2);
    const A = f(computedNegotiation.quoteAmount);
    const B = f(computedNegotiation.finalPayable);
    const cond = computedNegotiation.activeCondition.label;
    const k = ['adjustment', 'volume adjustment', 'adjustment', 'adjustment', 'timing adjustment'][objectionIdx];
    const tail = ' The full scope, author ownership, and 100% royalty structure remain unchanged.';

    let t = '';
    if (objectionIdx === 3) {
      t =
        x > 0
          ? `Based on the condition you confirmed (${cond}), we can prioritize the schedule and apply a ${x}% adjustment, bringing the final investment from ${A} to ${B}. Rush delivery, if needed, is structured separately.` +
            tail
          : `If you confirm the start date and required materials, we can prioritize the schedule; rush delivery would be structured separately.` +
            tail;
    } else if (x > 0) {
      t = `Based on the condition you confirmed (${cond}), we can apply a ${x}% ${k} to the final investment, bringing it from ${A} to ${B}.` + tail;
    } else {
      t = `At the current terms the final investment stays at ${A}. A stronger commitment, such as a larger upfront payment, a confirmed start or verified volume, would let us improve it.` + tail;
    }
    setGeneratedResponse(t);
  };

  const handleProceed = () => {
    document.getElementById('tool-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070605] text-[#F5F5F5] antialiased selection:bg-[#FF8F93] selection:text-black">
      {/* ====================================================================
          FULLSCREEN HERO SECTION
          ==================================================================== */}
      <section className="h-screen w-full overflow-hidden relative flex flex-col justify-center items-center text-center px-4 sm:px-6 z-10">
        {/* Background Looping Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260703_053131_1ec3dd1c-d627-44fb-ab20-6e1fce41b0d5.mp4"
            type="video/mp4"
          />
        </video>

        {/* Ambient Overlay matching hero palette */}
        <div className="absolute inset-0 bg-black/25 backdrop-brightness-90 pointer-events-none" />

        {/* Hero Headings (NO nav, NO subtext) */}
        <div className="relative z-20 max-w-4xl flex flex-col items-center">
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-[-0.03em] leading-[1.04]">
            Pegasus <span className="text-white/60">Quote Desk.</span>
            <span className="block text-white/60 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light mt-4 sm:mt-6 tracking-[-0.01em]">
              Financial Intelligence &amp; Publishing Asset Architecture
            </span>
          </h1>

          {/* EXACTLY ONE BUTTON: PROCEED */}
          <button
            onClick={handleProceed}
            className="mt-8 sm:mt-12 px-8 sm:px-10 py-3.5 sm:py-4 bg-white text-gray-950 font-semibold text-base sm:text-lg rounded-full hover:bg-white/90 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            Proceed
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ====================================================================
          PEGASUS QUOTE DESK TOOL WORKSPACE
          Adaptive with the hero color palette (obsidian, bronze, coral, salmon, gold)
          ==================================================================== */}
      <div id="tool-workspace" className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-10 py-12 relative z-20">
        {/* Tool Header & Action Controls */}
        <header className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-[#141110]/80 border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF8F93] to-[#F74750] flex items-center justify-center shadow-lg shadow-[#F74750]/20">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Pegasus Quote Desk</h2>
              <p className="text-xs text-[#A8A29E] tracking-wider uppercase font-medium">Flat Fee Self-Publishing Financial Engine</p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            <button
              onClick={() => setClientView(!clientView)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                clientView
                  ? 'bg-[#FF8F93]/20 border border-[#FF8F93] text-[#FF8F93]'
                  : 'bg-[#1C1816] border border-white/10 text-white/90 hover:bg-[#25201D]'
              }`}
            >
              {clientView ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{clientView ? 'Client view active' : 'Client / internal view'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#1C1816] border border-white/10 text-white/90 hover:bg-[#25201D] flex items-center gap-2 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={() => window.location.reload()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#1C1816] border border-white/10 text-white/90 hover:bg-[#25201D] flex items-center gap-2 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset assumptions</span>
            </button>
          </div>
        </header>

        {/* Informational Author-Ownership Banner */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#1A1615] border border-white/10 flex items-start gap-3.5 shadow-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF8F93] mt-1.5 shrink-0 shadow-[0_0_10px_#FF8F93]" />
          <p className="text-sm sm:text-base text-[#D6D3D1] leading-relaxed">
            <strong className="text-white font-semibold">Self-publishing model:</strong> the author retains full copyright, publishing rights, platform ownership, pricing control, and 100% of royalties under the flat fee model.
          </p>
        </div>

        {/* 10 Overview Summary Metric Cards */}
        <div className="mb-10">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A8A29E] mb-3">Overview Summary Metrics</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {/* 1. Total client investment */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Total Client Investment</span>
              <b className="text-2xl font-bold tabular-nums text-[#FF8F93]">{f(totalPackagePrice)}</b>
            </div>

            {/* 2. Platforms activated */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Platforms Activated</span>
              <b className="text-2xl font-bold tabular-nums text-white">{computedPlatforms.activatedCount}</b>
            </div>

            {/* 3. Adjusted market exposure */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Adjusted Exposure</span>
              <b className="text-2xl font-bold tabular-nums text-white">{computedPlatforms.adjustedExposure.toFixed(0)}M readers</b>
            </div>

            {/* 4. Monthly royalty range */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Monthly Royalty Range</span>
              <b className="text-xl font-bold tabular-nums text-[#FFE995]">
                {f(computedRoyalties.totalMonthlyRoyalty * (scLo / 100))} to {f(computedRoyalties.totalMonthlyRoyalty * (scHi / 100))}
              </b>
            </div>

            {/* 5. Annual royalty range */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Annual Royalty Range</span>
              <b className="text-xl font-bold tabular-nums text-[#FFE995]">
                {f(computedRoyalties.totalAnnualRoyalty * (scLo / 100))} to {f(computedRoyalties.totalAnnualRoyalty * (scHi / 100))}
              </b>
            </div>

            {/* 6. Author royalty retention */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Royalty Retention</span>
              <b className="text-2xl font-bold tabular-nums text-[#FF9271]">{computedRoyalties.avgRetention}% (100% owned)</b>
            </div>

            {/* 7. Direct channel advantage */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Direct Advantage / Mo</span>
              <b className="text-2xl font-bold tabular-nums text-[#FF8F93]">{f(directAdvantagePerMonth)}</b>
            </div>

            {/* 8. DIY true cost vs Pegasus */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">DIY Cost vs Pegasus</span>
              <b className="text-lg font-bold tabular-nums text-white">
                {f(computedComparison.totalDIYCost)} vs {f(computedComparison.totalPegasusCost)}
              </b>
            </div>

            {/* 9. Author hours & value saved */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Hours &amp; Value Saved</span>
              <b className="text-lg font-bold tabular-nums text-white">
                {computedComparison.hoursSaved} hrs, {f(computedComparison.valueOfHoursSaved)}
              </b>
            </div>

            {/* 10. Negotiated price */}
            <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/10 flex flex-col justify-between min-h-[92px] shadow-lg hover:border-white/20 transition-all">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">Negotiated Price</span>
              <b className="text-2xl font-bold tabular-nums text-[#E9699B]">{f(computedNegotiation.finalPayable)}</b>
              {!clientView && (
                <span className="text-[11px] text-[#FF8F93] font-medium mt-1">
                  Floor {f(computedNegotiation.floorPrice)}, margin {computedNegotiation.finalMarginPct}%
                </span>
              )}
            </div>
          </div>
          <p className="text-[11px] text-[#78716C] mt-2 italic">All sales, reach and royalty figures are estimates and scenarios, not guarantees.</p>
        </div>

        {/* Refined Segmented Navigation Bar */}
        <div className="sticky top-4 z-40 mb-8 bg-[#070605]/80 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
            {TABS.map((tab, idx) => {
              if (clientView && idx === 6) return null; // Hide Negotiation in Client View
              const isActive = activeTab === idx;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer flex-shrink-0 ${
                    isActive
                      ? 'bg-[#25201D] text-white shadow-lg border border-white/20 relative'
                      : 'text-[#A8A29E] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-[#FF8F93] to-[#E9699B] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="bg-[#141110] border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl">
          {/* TAB 0: PRODUCTION */}
          {activeTab === 0 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Project and Production</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Edit any price, quantity or cost. Costs and margins are internal and hidden in client view.
                </p>
              </div>

              {/* Assumptions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-5 rounded-2xl bg-[#1C1816] border border-white/5">
                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Book Type</label>
                  <select
                    value={bookType}
                    onChange={(e) => setBookType(e.target.value as any)}
                    className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                  >
                    <option value="n">Nonfiction</option>
                    <option value="f">Fiction (ghostwriting x1.25)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Estimated Word Count</label>
                  <input
                    type="number"
                    value={wordCount}
                    onChange={(e) => setWordCount(+e.target.value || 0)}
                    className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-right tabular-nums"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Pages to Ghostwrite (250w)</label>
                  <input
                    type="number"
                    value={pagesToGhostwrite ?? Math.round(wordCount / 250)}
                    onChange={(e) => setPagesToGhostwrite(+e.target.value)}
                    className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-right tabular-nums"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Rush Delivery</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="checkbox"
                      checked={rushDelivery}
                      onChange={(e) => setRushDelivery(e.target.checked)}
                      className="w-5 h-5 accent-[#FF8F93] rounded cursor-pointer"
                    />
                    <span className="text-xs text-white/80">{rushDelivery ? 'Active' : 'Standard'}</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Rush Surcharge %</label>
                  <input
                    type="number"
                    value={rushSurchargePct}
                    onChange={(e) => setRushSurchargePct(+e.target.value || 0)}
                    className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-right tabular-nums"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Currency Symbol</label>
                  <input
                    type="text"
                    value={cur}
                    onChange={(e) => setCur(e.target.value || '$')}
                    className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-center"
                  />
                </div>
              </div>

              {/* Book Specs */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Book Specifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#1C1816] border border-white/5 mb-4">
                  <div>
                    <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Trim Size (inches)</label>
                    <select
                      value={trimSize}
                      onChange={(e) => {
                        setTrimSize(e.target.value);
                        setWordsPerPage(null);
                      }}
                      className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                    >
                      <option value="5x8">5 x 8</option>
                      <option value="5.25x8">5.25 x 8</option>
                      <option value="5.5x8.5">5.5 x 8.5</option>
                      <option value="6x9">6 x 9</option>
                      <option value="8.5x11">8.5 x 11</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Paper</label>
                    <select
                      value={paper}
                      onChange={(e) => setPaper(e.target.value as any)}
                      className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                    >
                      <option value="w">White</option>
                      <option value="c">Cream</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Words Per Printed Page</label>
                    <input
                      type="number"
                      value={wordsPerPage ?? TRIM_SPECS[trimSize][2]}
                      onChange={(e) => setWordsPerPage(+e.target.value)}
                      className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-right tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Front &amp; Back Matter Pages</label>
                    <input
                      type="number"
                      value={matterPages}
                      onChange={(e) => setMatterPages(+e.target.value || 0)}
                      className="w-full bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white text-right tabular-nums"
                    />
                  </div>
                </div>

                {/* Specs Outputs */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Printed Pages</span>
                    <b className="text-xl font-bold text-white tabular-nums">{computedSpecs.pages}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Trim Size</span>
                    <b className="text-sm font-semibold text-white">{trimSize} in</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Spine Thickness</span>
                    <b className="text-sm font-semibold text-white tabular-nums">{computedSpecs.th.toFixed(2)} in</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Text Block Volume</span>
                    <b className="text-sm font-semibold text-white tabular-nums">{computedSpecs.vol.toFixed(1)} cu in</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Weight With Cover</span>
                    <b className="text-sm font-semibold text-white tabular-nums">{computedSpecs.oz.toFixed(1)} oz</b>
                  </div>
                </div>
              </div>

              {/* Services Table */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Available Production Services</h4>
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                      <tr>
                        <th className="py-3 px-4 w-12 text-center">Active</th>
                        <th className="py-3 px-4">Service</th>
                        <th className="py-3 px-4">Unit</th>
                        <th className="py-3 px-4 text-right">Qty</th>
                        <th className="py-3 px-4 text-right">Price/Unit</th>
                        {!clientView && <th className="py-3 px-4 text-right text-[#FF8F93]">Cost/Unit</th>}
                        <th className="py-3 px-4 text-right">Line Price</th>
                        {!clientView && <th className="py-3 px-4 text-right text-[#FF8F93]">Line Cost</th>}
                        {!clientView && <th className="py-3 px-4 text-right text-[#FF8F93]">Margin</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {computedProduction.serviceRows.map((s) => (
                        <tr key={s.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-2.5 px-4 text-center">
                            <input
                              type="checkbox"
                              checked={s.isEnabled}
                              onChange={(e) => {
                                setServicesState((prev) => ({
                                  ...prev,
                                  [s.id]: { ...prev[s.id], enabled: e.target.checked },
                                }));
                              }}
                              className="w-4 h-4 accent-[#FF8F93] rounded cursor-pointer"
                            />
                          </td>
                          <td className="py-2.5 px-4 font-medium text-white">{s.name}</td>
                          <td className="py-2.5 px-4 text-[#A8A29E] text-xs">{s.unit}</td>
                          <td className="py-2.5 px-4 text-right">
                            <input
                              type="number"
                              value={s.qty}
                              onChange={(e) => {
                                setServicesState((prev) => ({
                                  ...prev,
                                  [s.id]: { ...prev[s.id], qty: +e.target.value },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white"
                            />
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <input
                              type="number"
                              value={s.pricePerUnit}
                              onChange={(e) => {
                                setServicesState((prev) => ({
                                  ...prev,
                                  [s.id]: { ...prev[s.id], price: +e.target.value },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white"
                            />
                          </td>
                          {!clientView && (
                            <td className="py-2.5 px-4 text-right">
                              <input
                                type="number"
                                value={s.costPerUnit}
                                onChange={(e) => {
                                  setServicesState((prev) => ({
                                    ...prev,
                                    [s.id]: { ...prev[s.id], cost: +e.target.value },
                                  }));
                                }}
                                className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-[#FF8F93]"
                              />
                            </td>
                          )}
                          <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f(s.linePrice)}</td>
                          {!clientView && (
                            <td className="py-2.5 px-4 text-right font-medium text-[#FF8F93] tabular-nums">{f(s.lineCost)}</td>
                          )}
                          {!clientView && (
                            <td className="py-2.5 px-4 text-right font-medium text-[#86EFAC] tabular-nums">{f(s.lineMargin)}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-[#1C1816] font-bold text-white border-t border-white/10">
                      <tr>
                        <td colSpan={5} className="py-3 px-4 text-right uppercase text-xs tracking-wider">
                          Production Subtotal
                        </td>
                        {!clientView && <td className="py-3 px-4"></td>}
                        <td className="py-3 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedProduction.totalPrice)}</td>
                        {!clientView && (
                          <td className="py-3 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedProduction.totalCost)}</td>
                        )}
                        {!clientView && (
                          <td className="py-3 px-4 text-right tabular-nums text-[#86EFAC]">{f(computedProduction.margin)}</td>
                        )}
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {!clientView && (
                  <p className="text-xs text-[#FF8F93] mt-2 font-semibold">
                    Production Margin: {computedProduction.marginPct}%
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB 1: PLATFORMS */}
          {activeTab === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Publishing Platforms &amp; Market Exposure</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Adjust target list prices, platform reach, and market distribution. Pricing changes synchronize automatically with Royalties and Direct Channel.
                </p>
              </div>

              {/* Format List Pricing Hub */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF8F93]">Global Book Format List Pricing Hub</h4>
                    <p className="text-xs text-[#A8A29E]">Set default baseline retail list prices across book formats, or configure each store individually below.</p>
                  </div>
                  <button
                    onClick={() => {
                      setRoyaltyLinesState((prev) => {
                        const next = { ...prev };
                        ROYALTY_LINES.forEach((l) => {
                          if (l.id === 'wbp') return;
                          if (l.type === 'e') next[l.id] = { ...next[l.id], listPrice: globalFormatPrices.ebook };
                          if (l.type === 'p') next[l.id] = { ...next[l.id], listPrice: globalFormatPrices.paperback };
                          if (l.type === 'a') next[l.id] = { ...next[l.id], listPrice: globalFormatPrices.audiobook };
                        });
                        return next;
                      });
                      setDirectPaperbackPrice(globalFormatPrices.paperback);
                      setDirectEbookPrice(globalFormatPrices.ebook);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
                  >
                    Apply Target Prices to All Platforms
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Ebook Target Price</label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-[#A8A29E]">{cur}</span>
                      <input
                        type="number"
                        step="0.5"
                        value={globalFormatPrices.ebook}
                        onChange={(e) => setGlobalFormatPrices((prev) => ({ ...prev, ebook: +e.target.value || 0 }))}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Paperback Target Price</label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-[#A8A29E]">{cur}</span>
                      <input
                        type="number"
                        step="0.5"
                        value={globalFormatPrices.paperback}
                        onChange={(e) => setGlobalFormatPrices((prev) => ({ ...prev, paperback: +e.target.value || 0 }))}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Hardcover Target Price</label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-[#A8A29E]">{cur}</span>
                      <input
                        type="number"
                        step="0.5"
                        value={globalFormatPrices.hardcover}
                        onChange={(e) => setGlobalFormatPrices((prev) => ({ ...prev, hardcover: +e.target.value || 0 }))}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Audiobook Target Price</label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-[#A8A29E]">{cur}</span>
                      <input
                        type="number"
                        step="0.5"
                        value={globalFormatPrices.audiobook}
                        onChange={(e) => setGlobalFormatPrices((prev) => ({ ...prev, audiobook: +e.target.value || 0 }))}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Platforms Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                    <tr>
                      <th className="py-3 px-4 w-12 text-center">Active</th>
                      <th className="py-3 px-4">Platform</th>
                      <th className="py-3 px-4">Formats</th>
                      <th className="py-3 px-4">Target List Price ({cur})</th>
                      <th className="py-3 px-4 text-right">Markets (est.)</th>
                      <th className="py-3 px-4 text-right">Audience, M (est.)</th>
                      <th className="py-3 px-4">Setup</th>
                      <th className="py-3 px-4">Strategic Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {computedPlatforms.rows.map((p) => {
                      return (
                        <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-3 px-4 text-center">
                            <input
                              type="checkbox"
                              checked={p.isEnabled}
                              onChange={(e) => {
                                setPlatformsState((prev) => ({
                                  ...prev,
                                  [p.id]: { ...prev[p.id], enabled: e.target.checked },
                                }));
                              }}
                              className="w-4 h-4 accent-[#FF8F93] rounded cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-4 font-semibold text-white">{p.name}</td>
                          <td className="py-3 px-4 text-[#A8A29E] text-xs">{p.formats}</td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col gap-1.5">
                              {p.id === 'kdp' && (
                                <>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="text-[#A8A29E] w-16">Ebook:</span>
                                    <input
                                      type="number"
                                      step="0.5"
                                      value={royaltyLinesState['kde']?.listPrice ?? 7.99}
                                      onChange={(e) =>
                                        setRoyaltyLinesState((prev) => ({
                                          ...prev,
                                          kde: { ...prev.kde, listPrice: +e.target.value || 0 },
                                        }))
                                      }
                                      className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                    />
                                  </div>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="text-[#A8A29E] w-16">Paperback:</span>
                                    <input
                                      type="number"
                                      step="0.5"
                                      value={royaltyLinesState['kdpp']?.listPrice ?? 17.99}
                                      onChange={(e) =>
                                        setRoyaltyLinesState((prev) => ({
                                          ...prev,
                                          kdpp: { ...prev.kdpp, listPrice: +e.target.value || 0 },
                                        }))
                                      }
                                      className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                    />
                                  </div>
                                </>
                              )}

                              {p.id === 'apple' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Ebook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['ape']?.listPrice ?? 7.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        ape: { ...prev.ape, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'google' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Ebook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['goe']?.listPrice ?? 7.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        goe: { ...prev.goe, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'kobo' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Ebook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['koe']?.listPrice ?? 7.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        koe: { ...prev.koe, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'bn' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Ebook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['bne']?.listPrice ?? 7.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        bne: { ...prev.bne, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'd2d' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Ebook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['d2e']?.listPrice ?? 7.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        d2e: { ...prev.d2e, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'ingram' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Paperback:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['inp']?.listPrice ?? 17.99}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        inp: { ...prev.inp, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'audible' && (
                                <div className="flex items-center gap-1.5 text-xs">
                                  <span className="text-[#A8A29E] w-16">Audiobook:</span>
                                  <input
                                    type="number"
                                    step="0.5"
                                    value={royaltyLinesState['aua']?.listPrice ?? 19.95}
                                    onChange={(e) =>
                                      setRoyaltyLinesState((prev) => ({
                                        ...prev,
                                        aua: { ...prev.aua, listPrice: +e.target.value || 0 },
                                      }))
                                    }
                                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                  />
                                </div>
                              )}

                              {p.id === 'web' && (
                                <>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="text-[#A8A29E] w-16">Paperback:</span>
                                    <input
                                      type="number"
                                      step="0.5"
                                      value={directPaperbackPrice}
                                      onChange={(e) => setDirectPaperbackPrice(+e.target.value || 0)}
                                      className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                    />
                                  </div>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="text-[#A8A29E] w-16">Ebook:</span>
                                    <input
                                      type="number"
                                      step="0.5"
                                      value={directEbookPrice}
                                      onChange={(e) => {
                                        const v = +e.target.value || 0;
                                        setDirectEbookPrice(v);
                                        setRoyaltyLinesState((prev) => ({
                                          ...prev,
                                          wbe: { ...prev.wbe, listPrice: v },
                                        }));
                                      }}
                                      className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-white focus:border-[#FF8F93] focus:outline-none"
                                    />
                                  </div>
                                </>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              value={p.markets}
                              onChange={(e) => {
                                setPlatformsState((prev) => ({
                                  ...prev,
                                  [p.id]: { ...prev[p.id], markets: +e.target.value },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                            />
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              value={p.audience}
                              onChange={(e) => {
                                setPlatformsState((prev) => ({
                                  ...prev,
                                  [p.id]: { ...prev[p.id], audience: +e.target.value },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                            />
                          </td>
                          <td className="py-3 px-4 text-xs font-medium text-[#FFE995]">{p.setup}</td>
                          <td className="py-3 px-4 text-xs text-[#A8A29E]">{p.notes}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Overlap & Summary */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#1C1816] border border-white/5">
                <div className="flex items-center gap-3">
                  <label className="text-xs uppercase font-semibold text-[#A8A29E]">Platform Overlap %</label>
                  <input
                    type="number"
                    value={overlapPct}
                    onChange={(e) => setOverlapPct(+e.target.value || 0)}
                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                  />
                </div>
                <div className="text-xs text-[#A8A29E]">
                  Activated formats: <strong className="text-white">{computedPlatforms.formatsList}</strong>
                </div>
              </div>

              {/* Callout */}
              <div className="p-4 rounded-2xl bg-[#1A1615] border-l-4 border-[#FF8F93] text-sm text-white/90">
                Your book will be positioned across {computedPlatforms.activatedCount} platforms, covering up to {computedPlatforms.maxMarkets} markets and an estimated {computedPlatforms.adjustedExposure.toFixed(0)} million adjusted audience exposure. You retain full ownership and receive royalties directly.
              </div>
            </div>
          )}

          {/* TAB 2: ROYALTIES */}
          {activeTab === 2 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Royalty Ownership Dashboard</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Flat fee is the default and preferred model: the author keeps every royalty line below.
                </p>
              </div>

              {/* Scenarios Input */}
              <div className="flex flex-wrap items-center gap-6 p-4 rounded-2xl bg-[#1C1816] border border-white/5">
                <div className="flex items-center gap-3">
                  <label className="text-xs uppercase font-semibold text-[#A8A29E]">Low Scenario %</label>
                  <input
                    type="number"
                    value={scLo}
                    onChange={(e) => setScLo(+e.target.value || 0)}
                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-xs uppercase font-semibold text-[#A8A29E]">High Scenario %</label>
                  <input
                    type="number"
                    value={scHi}
                    onChange={(e) => setScHi(+e.target.value || 0)}
                    className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white"
                  />
                </div>
              </div>

              {/* Royalty Breakdown Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Platform &amp; Format</th>
                      <th className="py-3 px-4 text-right">List Price ({cur})</th>
                      <th className="py-3 px-4 text-right">Platform %</th>
                      <th className="py-3 px-4 text-right">Print Cost ({cur})</th>
                      <th className="py-3 px-4 text-right">Fees/Unit ({cur})</th>
                      <th className="py-3 px-4 text-right text-[#86EFAC]">Net/Unit</th>
                      <th className="py-3 px-4 text-right">Units/Mo</th>
                      <th className="py-3 px-4 text-right text-[#FF8F93]">Monthly</th>
                      <th className="py-3 px-4 text-right text-[#FF8F93]">Annual</th>
                      <th className="py-3 px-4 text-right">Retention</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {computedRoyalties.lines.map((l) => (
                      <tr key={l.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-4 font-medium text-white">{l.name}</td>
                        <td className="py-2.5 px-4 text-right">
                          <input
                            type="number"
                            step="0.5"
                            value={l.listPrice}
                            onChange={(e) => {
                              const val = +e.target.value || 0;
                              setRoyaltyLinesState((prev) => ({
                                ...prev,
                                [l.id]: { ...prev[l.id], listPrice: val },
                              }));
                              if (l.id === 'wbp') setDirectPaperbackPrice(val);
                              if (l.id === 'wbe') setDirectEbookPrice(val);
                            }}
                            className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          {l.id === 'wbp' ? (
                            <span className="text-[#A8A29E] text-xs pr-2">0% (direct)</span>
                          ) : (
                            <input
                              type="number"
                              step="1"
                              value={l.costPct}
                              onChange={(e) => {
                                const val = +e.target.value || 0;
                                setRoyaltyLinesState((prev) => ({
                                  ...prev,
                                  [l.id]: { ...prev[l.id], costPct: val },
                                }));
                              }}
                              className="w-16 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          {l.id === 'wbp' ? (
                            <span className="text-xs text-[#A8A29E] pr-1">{f2(computedOwnChannel.printCostPerCopy)}</span>
                          ) : l.type === 'p' ? (
                            <input
                              type="number"
                              step="0.05"
                              value={l.printCost}
                              onChange={(e) => {
                                const val = +e.target.value || 0;
                                setRoyaltyLinesState((prev) => ({
                                  ...prev,
                                  [l.id]: { ...prev[l.id], printCost: val },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                            />
                          ) : (
                            <span className="text-xs text-[#78716C] pr-2">$0.00</span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          {l.id === 'wbp' ? (
                            <span className="text-xs text-[#A8A29E] pr-1">see channel</span>
                          ) : (
                            <input
                              type="number"
                              step="0.05"
                              value={l.fees}
                              onChange={(e) => {
                                const val = +e.target.value || 0;
                                setRoyaltyLinesState((prev) => ({
                                  ...prev,
                                  [l.id]: { ...prev[l.id], fees: val },
                                }));
                              }}
                              className="w-16 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right font-bold text-[#86EFAC] tabular-nums">{f2(l.netPerUnit)}</td>
                        <td className="py-2.5 px-4 text-right">
                          <input
                            type="number"
                            step="1"
                            value={l.unitsPerMonth}
                            onChange={(e) => {
                              const val = Math.max(0, +e.target.value || 0);
                              setRoyaltyLinesState((prev) => ({
                                ...prev,
                                [l.id]: { ...prev[l.id], units: val },
                              }));
                              if (l.id === 'wbp') setDirectOrders(Math.max(1, Math.round(val / computedOwnChannel.u)));
                            }}
                            className="w-18 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f(l.monthlyRoyalty)}</td>
                        <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f(l.annualRoyalty)}</td>
                        <td className="py-2.5 px-4 text-right font-semibold text-[#FF9271] tabular-nums">{l.retentionPct}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#1C1816] font-bold text-white border-t border-white/10">
                    <tr>
                      <td colSpan={6} className="py-3 px-4 text-right uppercase text-xs tracking-wider">
                        Total Royalty Portfolio
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums text-white">
                        {N(computedRoyalties.lines.reduce((acc, l) => acc + (l.isPlatformActive ? l.unitsPerMonth : 0), 0))} units
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedRoyalties.totalMonthlyRoyalty)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedRoyalties.totalAnnualRoyalty)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FF9271]">{computedRoyalties.avgRetention}%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Source breakdown */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Royalty by Source (Per Month)</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Amazon KDP</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.sourceBreakdown.kdp)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Apple Books</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.sourceBreakdown.apple)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Google Play</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.sourceBreakdown.google)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Kobo</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.sourceBreakdown.kobo)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Other Stores</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.sourceBreakdown.other)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Own Website</span>
                    <b className="text-lg font-bold text-[#FF8F93] tabular-nums">{f(computedRoyalties.sourceBreakdown.web)}</b>
                  </div>
                </div>
              </div>

              {/* Breakeven metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#1C1816] border border-white/5">
                <div>
                  <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">Units to Recover Flat Fee Quote</span>
                  <b className="text-2xl font-bold text-white tabular-nums">{N(computedRoyalties.breakevenUnits)} copies</b>
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">Estimated Months to Breakeven</span>
                  <b className="text-2xl font-bold text-[#FF8F93] tabular-nums">{computedRoyalties.breakevenMonths} months</b>
                </div>
              </div>

              {/* Alternative Scenario: Revenue Share */}
              <div className="p-5 rounded-2xl bg-[#181413] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF9271]">Alternative Scenario: Revenue Share Architecture</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Author Pays Upfront %</label>
                    <input
                      type="number"
                      step="5"
                      value={revUpfront}
                      onChange={(e) => setRevUpfront(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Pegasus Recoup Share %</label>
                    <input
                      type="number"
                      step="5"
                      value={revPegasusA}
                      onChange={(e) => setRevPegasusA(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Pegasus Long-term Share %</label>
                    <input
                      type="number"
                      step="5"
                      value={revPegasusB}
                      onChange={(e) => setRevPegasusB(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Amount Fronted by Pegasus</span>
                    <b className="text-lg font-bold text-white tabular-nums">{f(computedRoyalties.frontedAmount)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Author Breakeven Units</span>
                    <b className="text-lg font-bold text-[#86EFAC] tabular-nums">{N(computedRoyalties.authorBreakevenRevShare)} copies</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Pegasus Recoup Units</span>
                    <b className="text-lg font-bold text-[#FFE995] tabular-nums">{N(computedRoyalties.pegasusRecoupRevShare)} copies</b>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WEBSITE */}
          {activeTab === 3 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Author Website: Owned Platform</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  WordPress is default. Pick a tier and the component stack automatically adapts. Price and costs are fully adjustable.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 p-5 rounded-2xl bg-[#1C1816] border border-white/5">
                <div>
                  <label className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1.5">Build Tier</label>
                  <select
                    value={webTier}
                    onChange={(e) => setWebTier(+e.target.value)}
                    className="bg-[#120F0E] border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
                  >
                    <option value={0}>Author Presence (Tier 0)</option>
                    <option value={1}>Author Platform (Tier 1)</option>
                    <option value={2}>Direct Revenue Engine (Tier 2)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2.5 mt-4">
                  <input
                    type="checkbox"
                    checked={includeWebsite}
                    onChange={(e) => setIncludeWebsite(e.target.checked)}
                    className="w-5 h-5 accent-[#FF8F93] rounded cursor-pointer"
                  />
                  <span className="text-sm font-semibold text-white">Include website in cumulative quote</span>
                </div>
              </div>

              {/* Components Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                    <tr>
                      <th className="py-3 px-4 w-12 text-center">Active</th>
                      <th className="py-3 px-4">Component</th>
                      <th className="py-3 px-4">Purpose &amp; Value</th>
                      <th className="py-3 px-4 text-right">Price ({cur})</th>
                      {!clientView && <th className="py-3 px-4 text-right text-[#FF8F93]">Cost ({cur})</th>}
                      {!clientView && <th className="py-3 px-4 text-right text-[#86EFAC]">Margin</th>}
                      <th className="py-3 px-4 text-right">Market Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {computedWebsite.componentRows.map((w) => (
                      <tr key={w.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5 px-4 text-center">
                          <input
                            type="checkbox"
                            checked={w.isEnabled}
                            onChange={(e) => {
                              setWebComponentsState((prev) => ({
                                ...prev,
                                [w.id]: { ...prev[w.id], enabled: e.target.checked },
                              }));
                            }}
                            className="w-4 h-4 accent-[#FF8F93] rounded cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-white">{w.name}</td>
                        <td className="py-2.5 px-4 text-xs text-[#A8A29E]">{w.purpose}</td>
                        <td className="py-2.5 px-4 text-right">
                          <input
                            type="number"
                            step="10"
                            value={w.price}
                            onChange={(e) => {
                              const val = +e.target.value || 0;
                              setWebComponentsState((prev) => ({
                                ...prev,
                                [w.id]: { ...prev[w.id], price: val },
                              }));
                            }}
                            className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                          />
                        </td>
                        {!clientView && (
                          <td className="py-2.5 px-4 text-right">
                            <input
                              type="number"
                              step="10"
                              value={w.cost}
                              onChange={(e) => {
                                const val = +e.target.value || 0;
                                setWebComponentsState((prev) => ({
                                  ...prev,
                                  [w.id]: { ...prev[w.id], cost: val },
                                }));
                              }}
                              className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-[#FF8F93] focus:border-[#FF8F93] focus:outline-none"
                            />
                          </td>
                        )}
                        {!clientView && (
                          <td className="py-2.5 px-4 text-right font-medium text-[#86EFAC] tabular-nums">
                            {f(w.price - w.cost)}
                          </td>
                        )}
                        <td className="py-2.5 px-4 text-right text-xs text-[#A8A29E] tabular-nums">
                          {f(w.marketMin)} to {f(w.marketMax)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#1C1816] font-bold text-white border-t border-white/10">
                    <tr>
                      <td colSpan={3} className="py-3 px-4 uppercase text-xs tracking-wider">
                        Website Total
                      </td>
                      <td className="py-3 px-4 text-right text-[#FF8F93] tabular-nums">{f(computedWebsite.totalPrice)}</td>
                      {!clientView && (
                        <td className="py-3 px-4 text-right text-[#FF8F93] tabular-nums">{f(computedWebsite.totalCost)}</td>
                      )}
                      {!clientView && (
                        <td className="py-3 px-4 text-right text-[#86EFAC] tabular-nums">{f(computedWebsite.margin)}</td>
                      )}
                      <td className="py-3 px-4 text-right text-xs text-[#A8A29E] tabular-nums">
                        {f(computedWebsite.marketRangeMin)} to {f(computedWebsite.marketRangeMax)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Email List Value Section */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Email List Value Analytics</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#1C1816] border border-white/5 mb-4">
                  <div>
                    <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">New Subs / Month</span>
                    <b className="text-xl font-bold text-white tabular-nums">{N(computedWebsite.newSubsMo)}</b>
                  </div>
                  <div>
                    <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">New Subs / Year</span>
                    <b className="text-xl font-bold text-white tabular-nums">{N(computedWebsite.newSubsYr)}</b>
                  </div>
                  <div>
                    <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">Estimated List Value</span>
                    <b className="text-xl font-bold text-[#86EFAC] tabular-nums">{f(computedWebsite.estimatedListVal)}</b>
                  </div>
                  <div>
                    <span className="text-xs uppercase font-semibold text-[#A8A29E] block mb-1">Estimated Email Revenue</span>
                    <b className="text-xl font-bold text-[#FFE995] tabular-nums">{f(computedWebsite.estimatedEmailRev)}</b>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: OWN CHANNEL */}
          {activeTab === 4 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Author Direct Revenue Engine</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Complete order economics for books sold directly from your own author platform. You keep 100% of reader customer data, retail profits, and backend pipeline opportunities.
                </p>
              </div>

              {/* SECTION 1: SALES & PRICING ASSUMPTIONS */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF8F93]">1. Direct Sales &amp; Retail Pricing</h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Orders / Month</label>
                    <input
                      type="number"
                      value={directOrders}
                      onChange={(e) => setDirectOrders(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Books / Order</label>
                    <input
                      type="number"
                      step="0.1"
                      value={booksPerOrder}
                      onChange={(e) => setBooksPerOrder(+e.target.value || 1)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Paperback Price ({cur})</label>
                    <input
                      type="number"
                      step="0.5"
                      value={directPaperbackPrice}
                      onChange={(e) => setDirectPaperbackPrice(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Ebook Price ({cur})</label>
                    <input
                      type="number"
                      step="0.5"
                      value={directEbookPrice}
                      onChange={(e) => {
                        const val = +e.target.value || 0;
                        setDirectEbookPrice(val);
                        setRoyaltyLinesState((prev) => ({
                          ...prev,
                          wbe: { ...prev.wbe, listPrice: val },
                        }));
                      }}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Shipping Charged ({cur})</label>
                    <input
                      type="number"
                      step="0.5"
                      value={shippingCharged}
                      onChange={(e) => setShippingCharged(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: PRODUCTION & PRINT SPECS */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF9271]">2. Print Production &amp; Physical Specifications</h4>
                  {customPrintCost !== null && (
                    <button
                      onClick={() => setCustomPrintCost(null)}
                      className="text-xs text-[#FF8F93] hover:underline cursor-pointer"
                    >
                      Reset Print Cost to Spec Formula ({f2(1 + 0.012 * computedSpecs.pages)})
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Print Cost / Copy ({cur})</label>
                    <input
                      type="number"
                      step="0.05"
                      value={computedOwnChannel.printCostPerCopy}
                      onChange={(e) => setCustomPrintCost(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Book Trim &amp; Pages</span>
                    <b className="text-sm font-semibold text-white block mt-1">{trimSize} in · {computedSpecs.pages} pages</b>
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Book Unit Weight</span>
                    <b className="text-sm font-semibold text-white block mt-1">{computedSpecs.oz.toFixed(1)} oz / book</b>
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Print Cost / Order</span>
                    <b className="text-sm font-semibold text-[#86EFAC] block mt-1">{f2(computedOwnChannel.printing)}</b>
                  </div>
                </div>
              </div>

              {/* SECTION 3: PACKAGING & SHIPPING LOGISTICS */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#FFE995]">3. Packaging Materials &amp; Parcel Postage</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Packaging Cost / Order ({cur})</label>
                    <input
                      type="number"
                      step="0.05"
                      value={pkgCost}
                      onChange={(e) => setPkgCost(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Packaging Weight (oz)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={pkgWeightOz}
                      onChange={(e) => setPkgWeightOz(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Base Postage Rate ({cur})</label>
                    <input
                      type="number"
                      step="0.1"
                      value={postageBase}
                      onChange={(e) => setPostageBase(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Postage / Oz ({cur})</label>
                    <input
                      type="number"
                      step="0.01"
                      value={postagePerOz}
                      onChange={(e) => setPostagePerOz(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8A29E] pt-1">
                  <span>Total shipping parcel weight: <strong className="text-white">{computedOwnChannel.totalWeightOz} oz</strong></span>
                  <span>Calculated carrier postage per order: <strong className="text-[#FFE995]">{f2(computedOwnChannel.shipping)}</strong></span>
                </div>
              </div>

              {/* SECTION 4: FULFILLMENT MODEL & OPERATIONS */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#E9699B]">4. Fulfillment Mode &amp; Operations</h4>
                  <div className="flex rounded-xl bg-[#141110] p-1 border border-white/10">
                    <button
                      onClick={() => setFulfillment('s')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        fulfillment === 's' ? 'bg-[#FF8F93] text-black shadow-md' : 'text-[#A8A29E] hover:text-white'
                      }`}
                    >
                      Self-Packed (Author Studio)
                    </button>
                    <button
                      onClick={() => setFulfillment('3')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        fulfillment === '3' ? 'bg-[#FF8F93] text-black shadow-md' : 'text-[#A8A29E] hover:text-white'
                      }`}
                    >
                      3PL Warehouse Logistics
                    </button>
                  </div>
                </div>

                {fulfillment === 's' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                      <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Packing Time / Order (minutes)</label>
                      <input
                        type="number"
                        value={packingMins}
                        onChange={(e) => setPackingMins(+e.target.value || 0)}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                      <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Packing Hourly Labor Rate ({cur})</label>
                      <input
                        type="number"
                        value={packingHourlyRate}
                        onChange={(e) => setPackingHourlyRate(+e.target.value || 0)}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5 flex flex-col justify-between">
                      <span className="text-[11px] uppercase font-semibold text-[#A8A29E] block">Packing Labor / Order</span>
                      <b className="text-base font-bold text-white tabular-nums">{f2(computedOwnChannel.packLabor)}</b>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                      <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">3PL Pick &amp; Pack Fee ({cur})</label>
                      <input
                        type="number"
                        step="0.25"
                        value={whPickPack}
                        onChange={(e) => setWhPickPack(+e.target.value || 0)}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                      <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Monthly Storage Fee ({cur})</label>
                      <input
                        type="number"
                        step="5"
                        value={whStorage}
                        onChange={(e) => setWhStorage(+e.target.value || 0)}
                        className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-[#141110] border border-white/5 flex flex-col justify-between">
                      <span className="text-[11px] uppercase font-semibold text-[#A8A29E] block">3PL Fulfillment / Order</span>
                      <b className="text-base font-bold text-white tabular-nums">{f2(computedOwnChannel.packLabor)}</b>
                    </div>
                  </div>
                )}
              </div>

              {/* SECTION 5: MERCHANT PROCESSING & PLATFORM OVERHEAD */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#86EFAC]">5. Payment Processing &amp; Platform Overhead</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Card Processing %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={cardPct}
                      onChange={(e) => setCardPct(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Card Flat Fee ({cur})</label>
                    <input
                      type="number"
                      step="0.05"
                      value={cardFlat}
                      onChange={(e) => setCardFlat(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Store Monthly Fee ({cur}/mo)</label>
                    <input
                      type="number"
                      step="5"
                      value={storeMonthlyFee}
                      onChange={(e) => setStoreMonthlyFee(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Economics Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Profit per Copy</span>
                  <b className="text-xl font-bold text-[#86EFAC] tabular-nums">{f2(computedOwnChannel.profitPerCopy)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Monthly Direct Profit</span>
                  <b className="text-xl font-bold text-white tabular-nums">{f(computedOwnChannel.monthlyDirectProfit)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Direct Margin</span>
                  <b className="text-xl font-bold text-[#FFE995] tabular-nums">{computedOwnChannel.profitMarginPct}%</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">KDP Net per Copy</span>
                  <b className="text-lg font-bold text-[#A8A29E] tabular-nums">{f2(computedRoyalties.kdpPaperbackNet)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Direct Advantage / Copy</span>
                  <b className="text-xl font-bold text-[#FF8F93] tabular-nums">{f2(directAdvantagePerCopy)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Monthly Advantage</span>
                  <b className="text-xl font-bold text-[#FF8F93] tabular-nums">{f(directAdvantagePerMonth)}</b>
                </div>
              </div>

              {/* Itemized Order Economics Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Financial Flow Element</th>
                      <th className="py-3 px-4 text-right">Per Order ({cur})</th>
                      <th className="py-3 px-4 text-right">Per Copy ({cur})</th>
                      <th className="py-3 px-4 text-right">Monthly ({cur})</th>
                      <th className="py-3 px-4">Operational Rationale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-2.5 px-4 font-semibold text-white">Gross Revenue (Books + Shipping)</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f2(computedOwnChannel.revenue)}</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f2(computedOwnChannel.revenue / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right font-semibold text-white tabular-nums">{f(computedOwnChannel.monthlyRevenue)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Retail paperback price + customer shipping contribution</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">1. Book Printing</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.printing)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.printCostPerCopy)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.printing * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Physical print run production cost</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">2. Packaging Materials</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.packaging)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.packaging / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.packaging * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Cushioned mailer, label, and protective insert</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">3. Shipping Carrier Postage</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.shipping)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.shipping / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.shipping * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Calculated USPS / commercial parcel postage</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">4. Packing Labor / 3PL Pick &amp; Pack</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.packLabor)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.packLabor / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.packLabor * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">{fulfillment === 's' ? 'Author/studio fulfillment labor' : '3PL warehouse handling fee'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">5. Merchant Processing (Stripe/PayPal)</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.processingFee)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.processingFee / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.processingFee * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Credit card gateway merchant fee</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#A8A29E]">6. Store Platform &amp; Storage Overhead</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.platformFeeAlloc)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f2(computedOwnChannel.platformFeeAlloc / computedOwnChannel.u)}</td>
                      <td className="py-2.5 px-4 text-right text-[#FF8F93] tabular-nums">-{f(computedOwnChannel.platformFeeAlloc * directOrders)}</td>
                      <td className="py-2.5 px-4 text-xs text-[#A8A29E]">Monthly ecommerce SaaS + warehouse storage allocated</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-[#1C1816] font-bold text-white border-t border-white/10">
                    <tr>
                      <td className="py-3 px-4 uppercase text-xs tracking-wider">Net Direct Author Profit</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#86EFAC]">{f2(computedOwnChannel.profitPerOrder)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#86EFAC]">{f2(computedOwnChannel.profitPerCopy)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#86EFAC]">{f(computedOwnChannel.monthlyDirectProfit)}</td>
                      <td className="py-3 px-4 text-xs text-[#86EFAC]">Margin: {computedOwnChannel.profitMarginPct}% · Break-even: {computedOwnChannel.monthlyDirectProfit > 0 && computedProduction.ownChannelSetupPrice > 0 ? (computedProduction.ownChannelSetupPrice / computedOwnChannel.monthlyDirectProfit).toFixed(1) + ' mo' : 'n/a'}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Bundles Builder */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Dynamic Bundle &amp; Upsell Builder</h4>
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Bundle Configuration</th>
                        <th className="py-3 px-4 text-right">Extra Retail Price ({cur})</th>
                        <th className="py-3 px-4 text-right">Extra Unit Cost ({cur})</th>
                        <th className="py-3 px-4 text-right">Total Bundle Revenue ({cur})</th>
                        <th className="py-3 px-4 text-right text-[#86EFAC]">Bundle Net Margin ({cur})</th>
                        <th className="py-3 px-4 text-right">Margin %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {BUNDLES.map((b, i) => {
                        const extraP = bundlesState[i]?.price ?? b.defaultPrice;
                        const extraC = bundlesState[i]?.cost ?? b.defaultCost;
                        const bRev = directPaperbackPrice + shippingCharged + extraP;
                        const bMargin = bRev - computedOwnChannel.totalCostPerOrder - extraC - (extraP * cardPct) / 100;
                        const bMarginPct = bRev > 0 ? Math.round((bMargin / bRev) * 100) : 0;
                        return (
                          <tr key={b.name} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-2.5 px-4 font-semibold text-white">{b.name}</td>
                            <td className="py-2.5 px-4 text-right">
                              <input
                                type="number"
                                step="1"
                                value={extraP}
                                onChange={(e) =>
                                  setBundlesState((prev) => ({
                                    ...prev,
                                    [i]: { ...prev[i], price: +e.target.value || 0 },
                                  }))
                                }
                                className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                              />
                            </td>
                            <td className="py-2.5 px-4 text-right">
                              <input
                                type="number"
                                step="1"
                                value={extraC}
                                onChange={(e) =>
                                  setBundlesState((prev) => ({
                                    ...prev,
                                    [i]: { ...prev[i], cost: +e.target.value || 0 },
                                  }))
                                }
                                className="w-20 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-1 text-right tabular-nums text-sm text-[#FF8F93] focus:border-[#FF8F93] focus:outline-none"
                              />
                            </td>
                            <td className="py-2.5 px-4 text-right tabular-nums font-medium text-white">{f2(bRev)}</td>
                            <td className="py-2.5 px-4 text-right tabular-nums font-bold text-[#86EFAC]">{f2(bMargin)}</td>
                            <td className="py-2.5 px-4 text-right tabular-nums font-medium text-[#FFE995]">{bMarginPct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION 9: HIGH-TICKET BACKEND CLIENT FUNNEL */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF8F93]">6. High-Ticket Backend Client Conversion Funnel</h4>
                <p className="text-xs text-[#A8A29E]">Books are the ultimate top-of-funnel customer acquisition asset. Model your consulting, speaking, course, or corporate client pipeline below.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Monthly Readers in Funnel</label>
                    <input
                      type="number"
                      step="10"
                      value={backendReaders}
                      onChange={(e) => setBackendReaders(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Reader-to-Client Conv. %</label>
                    <input
                      type="number"
                      step="0.5"
                      value={readerToClientPct}
                      onChange={(e) => setReaderToClientPct(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">High-Ticket Client Value ({cur})</label>
                    <input
                      type="number"
                      step="250"
                      value={clientValue}
                      onChange={(e) => setClientValue(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">New Clients / Month</span>
                    <b className="text-xl font-bold text-white tabular-nums">{computedOwnChannel.backendClientsMo} clients</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Monthly Pipeline Revenue</span>
                    <b className="text-xl font-bold text-[#86EFAC] tabular-nums">{f(computedOwnChannel.backendMonthlyRevenue)}</b>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#141110] border border-white/5">
                    <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Annual Pipeline Value</span>
                    <b className="text-xl font-bold text-[#FFE995] tabular-nums">{f(computedOwnChannel.backendAnnualRevenue)}</b>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: COMPARISON */}
          {activeTab === 5 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">True Cost of Doing It Yourself</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Freelancer invoices on the same scope, plus author management time, rework, delay and software. Adjust any parameter below to evaluate your true opportunity cost.
                </p>
              </div>

              {/* Comparison Assumption Controls */}
              <div className="p-5 rounded-2xl bg-[#1C1816] border border-white/10 space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-[#FF8F93]">Comparison Parameters &amp; Opportunity Value</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Author Hourly Value ({cur})</label>
                    <input
                      type="number"
                      step="5"
                      value={authorHourlyRate}
                      onChange={(e) => setAuthorHourlyRate(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Freelancer Hours</label>
                    <input
                      type="number"
                      step="1"
                      value={freelancerHours}
                      onChange={(e) => setFreelancerHours(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Pegasus Hours</label>
                    <input
                      type="number"
                      step="1"
                      value={pegasusHours}
                      onChange={(e) => setPegasusHours(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">DIY Software Cost ({cur})</label>
                    <input
                      type="number"
                      step="20"
                      value={softwareFreelancer}
                      onChange={(e) => setSoftwareFreelancer(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Freelancer Rework %</label>
                    <input
                      type="number"
                      step="1"
                      value={reworkFreelancerPct}
                      onChange={(e) => setReworkFreelancerPct(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-[#141110] border border-white/5">
                    <label className="text-[11px] uppercase font-semibold text-[#A8A29E] block mb-1">Delay Weeks</label>
                    <input
                      type="number"
                      step="1"
                      value={delayWeeksFreelancer}
                      onChange={(e) => setDelayWeeksFreelancer(+e.target.value || 0)}
                      className="w-full bg-[#100D0C] border border-white/10 rounded-lg px-2.5 py-1 text-right tabular-nums text-sm text-white focus:border-[#FF8F93] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Side-by-side Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#161211]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#1C1816] text-[#A8A29E] text-xs uppercase font-semibold tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Metric</th>
                      <th className="py-3 px-4 text-right">Freelancer Stack (DIY)</th>
                      <th className="py-3 px-4 text-right text-[#FF8F93]">Pegasus Partnership</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="py-3 px-4 font-medium text-white">Direct Production Invoices</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.freelancerInvoices)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedComparison.pegasusInvoices)}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-white">Author Management Time Cost</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FFE995]">{f(computedComparison.mgmtFreelancer)}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-[#FFE995]">{f(computedComparison.mgmtPegasus)}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-white">Rework &amp; Delay Allowance</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.reworkFreelancer)}</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.reworkPegasus)}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-white">Launch Delay Opportunity Cost</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.delayFreelancer)}</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.delayPegasus)}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-white">Software, Tools &amp; Plugins</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.softwareFreelancer)}</td>
                      <td className="py-3 px-4 text-right tabular-nums">{f(computedComparison.softwarePegasus)}</td>
                    </tr>
                    <tr className="bg-[#1C1816] font-bold text-base">
                      <td className="py-4 px-4 text-white">True Commercial Cost</td>
                      <td className="py-4 px-4 text-right tabular-nums text-white">{f(computedComparison.totalDIYCost)}</td>
                      <td className="py-4 px-4 text-right tabular-nums text-[#FF8F93]">{f(computedComparison.totalPegasusCost)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Comparison Output Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block mb-1">Pegasus Advantage</span>
                  <b className="text-2xl font-bold text-[#86EFAC] tabular-nums">{f(computedComparison.commercialAdvantage)}</b>
                </div>
                <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block mb-1">Author Hours Saved</span>
                  <b className="text-2xl font-bold text-white tabular-nums">{computedComparison.hoursSaved} hours</b>
                </div>
                <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block mb-1">Value of Hours Saved</span>
                  <b className="text-2xl font-bold text-white tabular-nums">{f(computedComparison.valueOfHoursSaved)}</b>
                </div>
                <div className="p-4 rounded-2xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block mb-1">Breakeven Hourly Rate</span>
                  <b className="text-2xl font-bold text-[#FFE995] tabular-nums">
                    {computedComparison.breakevenRate > 0 ? `${f(computedComparison.breakevenRate)}/hr` : 'None needed'}
                  </b>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: NEGOTIATION */}
          {activeTab === 6 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Deal Architect</h3>
                <p className="text-sm text-[#A8A29E] mt-1">
                  Pick one objection, then the client’s real condition. Discounts apply only to final cumulative quote.
                </p>
              </div>

              {/* Objection Selector */}
              <div className="flex flex-wrap gap-2.5">
                {OBJECTIONS.map((o, idx) => (
                  <button
                    key={o.type}
                    onClick={() => {
                      setObjectionIdx(idx);
                      setConditionIdx(0);
                      setSecondaryIdx(0);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      objectionIdx === idx
                        ? 'bg-[#25201D] border border-[#FF8F93] text-[#FF8F93] shadow-lg shadow-[#FF8F93]/10'
                        : 'bg-[#161211] border border-white/10 text-[#A8A29E] hover:text-white'
                    }`}
                  >
                    {o.type} Objection
                  </button>
                ))}
              </div>

              {/* Objection Context */}
              <div className="p-4 rounded-2xl bg-[#1C1816] border border-white/10 text-sm text-[#D6D3D1] space-y-1">
                <div>
                  <strong className="text-white">Client says:</strong> "{computedNegotiation.activeObjection.clientSays}"
                </div>
                <div>
                  <strong className="text-[#FF8F93]">Primary lever:</strong> {computedNegotiation.activeObjection.primaryLever}.{' '}
                  <strong className="text-[#E9699B]">Secondary lever:</strong> {computedNegotiation.activeObjection.secondaryLever}.
                </div>
              </div>

              {/* Condition Options */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#FF8F93] mb-3">Client Condition</h4>
                <div className="space-y-2">
                  {(OBJECTION_CONDITIONS[objectionIdx] || PAYMENT_CONDITIONS).map((c, j) => (
                    <label
                      key={c.label}
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                        conditionIdx === j
                          ? 'bg-[#25201D] border-[#FF8F93] text-white'
                          : 'bg-[#161211] border-white/5 text-[#A8A29E] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="clientCondition"
                          checked={conditionIdx === j}
                          onChange={() => setConditionIdx(j)}
                          className="w-4 h-4 accent-[#FF8F93]"
                        />
                        <span className="text-sm font-medium">{c.label}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        {c.verify && <span className="text-[#FFE995]">Verify: {c.verify}</span>}
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <span className="text-[#86EFAC]">+</span>
                          <input
                            type="number"
                            step="0.5"
                            value={customCondDiscount[`${objectionIdx}_${j}`] ?? c.discountPct}
                            onChange={(e) => {
                              const val = +e.target.value || 0;
                              setCustomCondDiscount((prev) => ({
                                ...prev,
                                [`${objectionIdx}_${j}`]: val,
                              }));
                            }}
                            className="w-16 bg-[#100D0C] border border-white/10 rounded-lg px-2 py-0.5 text-right tabular-nums text-xs text-[#86EFAC] focus:border-[#FF8F93] focus:outline-none"
                          />
                          <span className="text-[#86EFAC]">%</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Deal Outcome Bar & Status */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-[#A8A29E] uppercase mb-2">
                  <span>Discount Applied vs Allowed Cap</span>
                  <span className="text-white tabular-nums">
                    {computedNegotiation.appliedDiscountPct.toFixed(1)}% of max {computedNegotiation.tierCap}%
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#100D0C] border border-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FF8F93] to-[#F74750] transition-all duration-300 rounded-full"
                    style={{
                      width: `${Math.min(
                        (computedNegotiation.appliedDiscountPct / Math.max(computedNegotiation.tierCap, 0.01)) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* Outcome Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Cumulative Quote</span>
                  <b className="text-lg font-bold text-white tabular-nums">{f(computedNegotiation.quoteAmount)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Discount Amount</span>
                  <b className="text-lg font-bold text-[#FF8F93] tabular-nums">{f(computedNegotiation.discountAmount)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Final Payable</span>
                  <b className="text-xl font-bold text-[#86EFAC] tabular-nums">{f(computedNegotiation.finalPayable)}</b>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1A1615] border border-white/5">
                  <span className="text-[11px] text-[#A8A29E] uppercase font-semibold block">Final Margin</span>
                  <b className="text-lg font-bold text-white tabular-nums">{computedNegotiation.finalMarginPct}%</b>
                </div>
              </div>

              {/* Outcome Status Banner */}
              <div
                className={`p-4 rounded-2xl border-l-4 text-sm font-medium ${
                  computedNegotiation.status === 'ok'
                    ? 'bg-[#86EFAC]/10 border-[#86EFAC] text-[#86EFAC]'
                    : computedNegotiation.status === 'am'
                    ? 'bg-[#FFE995]/10 border-[#FFE995] text-[#FFE995]'
                    : 'bg-[#F74750]/15 border-[#F74750] text-[#FF8F93]'
                }`}
              >
                {computedNegotiation.status === 'ok'
                  ? 'Approve. The discount is within the approved cap and comfortably above the safety floor.'
                  : computedNegotiation.status === 'am'
                  ? 'Trade required. Ask for a stronger condition before offering this concession.'
                  : 'Do not offer. This discount breaches the approved safety floor. Trade required or management approval needed.'}
              </div>

              {/* Response Generator */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleGenerateResponse}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF8F93] to-[#F74750] text-black font-semibold text-xs uppercase tracking-wider shadow-lg hover:opacity-90 transition-all cursor-pointer"
                >
                  Generate response
                </button>
                <textarea
                  rows={4}
                  value={generatedResponse}
                  onChange={(e) => setGeneratedResponse(e.target.value)}
                  placeholder="Click 'Generate response' to formulate the negotiation proposal, or type here freely."
                  className="w-full bg-[#120F0E] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-[#FF8F93] transition-colors leading-relaxed"
                />
              </div>
            </div>
          )}
        </div>

        {/* Global Footer Statement */}
        <footer className="mt-12 text-center text-xs text-[#78716C]">
          Pegasus Quote Desk · Flat-Fee Publishing Architecture &amp; Asset Planning · All Rights Reserved
        </footer>
      </div>
    </div>
  );
}
