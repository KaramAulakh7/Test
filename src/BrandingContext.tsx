
import React, { createContext, useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { StoreModel } from "./redux/slices/store";
import { useGetBrandQuery } from "./services/BrandSettingService";
import i18n from "./i18n";

const BrandingContext = createContext<any>(null);

export const BrandingProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useSelector((state: StoreModel) => state.auth.user);
  const coachConfigId = user?.coachConfig?._id || user?.coachConfig;

  const { data, isLoading, refetch } = useGetBrandQuery(coachConfigId, {
    skip: !coachConfigId,
  });

  useEffect(() => {
    if (coachConfigId) {
      refetch();
    }
  }, [coachConfigId])

  const [brandingData, setBrandingData] = useState<any>(null);

  console.log(brandingData, ":>98uhbrandingData");
  
  useEffect(() => {
    if (data?.data) {
      setBrandingData(data.data);
      i18n.changeLanguage(data.data?.language);
    }
  }, [data]);

  return (
    <BrandingContext.Provider value={{ brandingData, isLoading }}>
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => useContext(BrandingContext);
