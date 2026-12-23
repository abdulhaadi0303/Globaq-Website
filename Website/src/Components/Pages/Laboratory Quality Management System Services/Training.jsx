/* eslint-disable react/prop-types -- The training overview is supplied by the laboratory route configuration. */
import { Navigate, useLocation } from "react-router-dom";
import LaboratoryServiceDetail from "./LaboratoryServiceDetail";
import { laboratoryCourses, laboratoryTrainingPath } from "./laboratoryTraining";

export default function LaboratoryTrainingRoute({ page }) {
  const { hash, search } = useLocation();
  // Hosts may carry an old course fragment onto the overview after the HTTP redirect.
  const bookmarkedCourse = hash && laboratoryCourses.find(({ legacyPath }) => legacyPath?.endsWith(hash));
  if (bookmarkedCourse || !page) {
    return <Navigate to={{ pathname: bookmarkedCourse?.path ?? laboratoryTrainingPath, search }} replace />;
  }

  return <LaboratoryServiceDetail page={page} />;
}
