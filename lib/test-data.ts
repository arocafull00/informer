import adirData from "@/data/adir.json";
import ados2AdultoData from "@/data/ados2-adulto.json";
import ados2NinoData from "@/data/ados2-nino.json";
import ados2Modulo1Data from "@/data/ados2-modulo1.json";
import dersData from "@/data/ders.json";
import staiData from "@/data/stai.json";
import staicData from "@/data/staic.json";
import type { Question, TestType } from "@/lib/types";

export const testData: Record<TestType, Question[]> = {
  ADIR: adirData as unknown as Question[],
  ADOS2_ADULTO: ados2AdultoData as unknown as Question[],
  ADOS2_NINO: ados2NinoData as unknown as Question[],
  ADOS2_MODULO1: ados2Modulo1Data as unknown as Question[],
  CUMANES: [],
  CARAS_R: [],
  STAI: staiData as unknown as Question[],
  STAIC: staicData as unknown as Question[],
  RIAS: [],
  DERS: dersData as unknown as Question[],
  PROESC: [],
};

export const testLabels: Record<TestType, string> = {
  ADIR: "ADI-R",
  ADOS2_ADULTO: "ADOS-2 Adulto",
  ADOS2_NINO: "ADOS-2 Niño",
  ADOS2_MODULO1: "ADOS-2 Módulo 1",
  CUMANES: "CUMANES",
  CARAS_R: "CARAS-R",
  STAI: "STAI",
  STAIC: "STAIC",
  RIAS: "RIAS",
  DERS: "DERS",
  PROESC: "PROESC",
};
