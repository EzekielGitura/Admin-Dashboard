import { Box, Button, MenuItem, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";

const departments = ["Mechanics", "Car Wash", "Parking", "Parts Store"];
const recordTypes = [
  "Service",
  "Parking",
  "Parts Sale",
  "New Inventory Part",
  "Inventory Restock",
];
const vehicleTypes = ["Saloon", "SUV", "Van", "Truck", "Motorcycle"];

const Form = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = (values, actions) => {
    console.log("Sprint Care Auto record", values);
    actions.resetForm();
  };

  return (
    <Box m="20px">
      <Header
        title="NEW RECORD"
        subtitle="Capture garage work, parking, parts sales, and inventory updates"
      />

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={recordSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="24px"
              gridTemplateColumns="repeat(4, minmax(0, 1fr))"
              sx={{
                "& > div": { gridColumn: isNonMobile ? undefined : "span 4" },
              }}
            >
              <TextField
                select
                fullWidth
                variant="filled"
                label="Record Type"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.recordType}
                name="recordType"
                error={!!touched.recordType && !!errors.recordType}
                helperText={touched.recordType && errors.recordType}
                sx={{ gridColumn: "span 2" }}
              >
                {recordTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                select
                fullWidth
                variant="filled"
                label="Department"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.department}
                name="department"
                error={!!touched.department && !!errors.department}
                helperText={touched.department && errors.department}
                sx={{ gridColumn: "span 2" }}
              >
                {departments.map((department) => (
                  <MenuItem key={department} value={department}>
                    {department}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                variant="filled"
                type="date"
                label="Date"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.date}
                name="date"
                error={!!touched.date && !!errors.date}
                helperText={touched.date && errors.date}
                InputLabelProps={{ shrink: true }}
                sx={{ gridColumn: "span 4" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Owner Name"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.ownerName}
                name="ownerName"
                error={!!touched.ownerName && !!errors.ownerName}
                helperText={touched.ownerName && errors.ownerName}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Phone Number"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.phone}
                name="phone"
                error={!!touched.phone && !!errors.phone}
                helperText={touched.phone && errors.phone}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Plate Number"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.plateNumber}
                name="plateNumber"
                error={!!touched.plateNumber && !!errors.plateNumber}
                helperText={touched.plateNumber && errors.plateNumber}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                select
                fullWidth
                variant="filled"
                label="Vehicle Type"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.vehicleType}
                name="vehicleType"
                error={!!touched.vehicleType && !!errors.vehicleType}
                helperText={touched.vehicleType && errors.vehicleType}
                sx={{ gridColumn: "span 2" }}
              >
                {vehicleTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label={
                  values.department === "Parts Store"
                    ? "Part Name"
                    : "Work Done / Item Sold"
                }
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.workDone}
                name="workDone"
                error={!!touched.workDone && !!errors.workDone}
                helperText={touched.workDone && errors.workDone}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label={
                  values.department === "Mechanics"
                    ? "Mechanic Number"
                    : values.department === "Car Wash"
                    ? "Car Wash Attendant Number"
                    : "Staff Responsible"
                }
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.staff}
                name="staff"
                error={!!touched.staff && !!errors.staff}
                helperText={touched.staff && errors.staff}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="number"
                label={
                  values.department === "Parts Store"
                    ? "Selling Price"
                    : "Amount Charged"
                }
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.amountCharged}
                name="amountCharged"
                error={!!touched.amountCharged && !!errors.amountCharged}
                helperText={touched.amountCharged && errors.amountCharged}
                sx={{ gridColumn: "span 1" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="number"
                label={
                  values.department === "Parts Store" ? "Buying Price" : "Cost"
                }
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.cost}
                name="cost"
                error={!!touched.cost && !!errors.cost}
                helperText={touched.cost && errors.cost}
                sx={{ gridColumn: "span 1" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Quantity"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.quantity}
                name="quantity"
                error={!!touched.quantity && !!errors.quantity}
                helperText={touched.quantity && errors.quantity}
                sx={{ gridColumn: "span 1" }}
              />
              {values.department === "Parts Store" && (
                <>
                  <TextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Part Category"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.partCategory}
                    name="partCategory"
                    sx={{ gridColumn: "span 2" }}
                  />
                  <TextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="SKU"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.sku}
                    name="sku"
                    sx={{ gridColumn: "span 1" }}
                  />
                  <TextField
                    fullWidth
                    variant="filled"
                    type="number"
                    label="Reorder Level"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.reorderLevel}
                    name="reorderLevel"
                    sx={{ gridColumn: "span 1" }}
                  />
                </>
              )}
              <TextField
                fullWidth
                variant="filled"
                type="datetime-local"
                label="Time In"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.timeIn}
                name="timeIn"
                InputLabelProps={{ shrink: true }}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="datetime-local"
                label="Time Out"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.timeOut}
                name="timeOut"
                InputLabelProps={{ shrink: true }}
                sx={{ gridColumn: "span 2" }}
              />
            </Box>
            <Box display="flex" justifyContent="end" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Save Record
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const recordSchema = yup.object().shape({
  recordType: yup.string().required("required"),
  department: yup.string().required("required"),
  date: yup.string().required("required"),
  ownerName: yup.string(),
  phone: yup.string().matches(phoneRegExp, "Phone number is not valid"),
  plateNumber: yup.string(),
  vehicleType: yup.string(),
  workDone: yup.string().required("required"),
  staff: yup.string().required("required"),
  amountCharged: yup.number().min(0, "must be positive").required("required"),
  cost: yup.number().min(0, "must be positive"),
  quantity: yup.number().min(0, "must be positive"),
  reorderLevel: yup.number().min(0, "must be positive"),
});

const initialValues = {
  recordType: "",
  department: "",
  date: new Date().toISOString().slice(0, 10),
  ownerName: "",
  phone: "",
  plateNumber: "",
  vehicleType: "",
  workDone: "",
  staff: "",
  amountCharged: "",
  cost: "",
  quantity: 1,
  partCategory: "",
  sku: "",
  reorderLevel: "",
  timeIn: "",
  timeOut: "",
};

export default Form;
