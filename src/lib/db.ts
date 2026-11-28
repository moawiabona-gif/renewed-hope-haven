import { supabase } from "@/integrations/supabase/client";

type Collection = "bookings" | "medOrders" | "pets" | "vaccinations";

const listeners = new Map<Collection, Set<() => void>>();

export function subscribeCollection(collection: Collection, cb: () => void) {
  let set = listeners.get(collection);
  if (!set) {
    set = new Set();
    listeners.set(collection, set);
  }
  set.add(cb);
  return () => {
    set?.delete(cb);
  };
}

function notifyCollection(collection: Collection) {
  listeners.get(collection)?.forEach((cb) => cb());
}

function mapBookingFromRow(row: any) {
  return {
    id: row.id,
    ref: row.ref,
    status: row.status,
    serviceId: row.service_id,
    serviceName: row.service_name,
    category: row.category,
    categoryLabel: row.category_label,
    doctorId: row.doctor_id,
    doctorName: row.doctor_name,
    date: row.date,
    time: row.time,
    location: row.location,
    address: row.address ?? "",
    price: row.price,
    priceType: row.price_type,
    customerName: row.customer_name,
    phone: row.phone,
    petName: row.pet_name,
    petType: row.pet_type,
    petAge: row.pet_age ?? "",
    petGender: row.pet_gender ?? "male",
    notes: row.notes ?? "",
    source: row.source ?? "whatsapp",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapBookingToRow(data: any) {
  return {
    ref: data.ref,
    status: data.status ?? "pending",
    service_id: data.serviceId,
    service_name: data.serviceName,
    category: data.category,
    category_label: data.categoryLabel,
    doctor_id: data.doctorId,
    doctor_name: data.doctorName,
    date: data.date,
    time: data.time,
    location: data.location ?? "clinic",
    address: data.address || null,
    price: data.price ?? null,
    price_type: data.priceType ?? null,
    customer_name: data.customerName,
    phone: data.phone,
    pet_name: data.petName,
    pet_type: data.petType ?? "cat",
    pet_age: data.petAge || null,
    pet_gender: data.petGender || null,
    notes: data.notes || null,
    source: data.source ?? "whatsapp",
  };
}

function mapMedOrderToRow(data: any) {
  return {
    medicine_id: data.medicineId,
    medicine_name: data.medicineName,
    price: data.price ?? null,
    price_label: data.priceLabel ?? null,
    qty: Number(data.qty ?? 1),
    customer_name: data.customerName,
    phone: data.phone,
    lang: data.lang ?? "ar",
  };
}

function mapPetFromRow(row: any) {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    age: row.age ?? "",
    gender: row.gender ?? "male",
    breed: row.breed ?? "",
    weight: row.weight ?? "",
    notes: row.notes ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapPetToRow(data: any) {
  return {
    name: data.name,
    type: data.type ?? "cat",
    age: data.age || null,
    gender: data.gender || null,
    breed: data.breed || null,
    weight: data.weight || null,
    notes: data.notes || null,
  };
}

function mapVaccinationFromRow(row: any) {
  return {
    id: row.id,
    petId: row.pet_id,
    petName: row.pet_name ?? "",
    vaccineId: row.vaccine_id ?? "",
    vaccineName: row.vaccine_name,
    date: row.date,
    nextDate: row.next_date,
    notes: row.notes ?? "",
    createdAt: row.created_at,
  };
}

function mapVaccinationToRow(data: any) {
  return {
    pet_id: data.petId || null,
    pet_name: data.petName || null,
    vaccine_id: data.vaccineId || null,
    vaccine_name: data.vaccineName ?? null,
    date: data.date,
    next_date: data.nextDate || null,
    notes: data.notes || null,
  };
}

export const db = {
  async listShared(collection: Collection, opts?: { order?: string }) {
    const desc = opts?.order?.startsWith("-");
    const field = opts?.order?.replace(/^-/, "");
    const orderCol =
      field === "nextDate" ? "next_date" : field === "createdAt" ? "created_at" : "created_at";

    if (collection === "bookings") {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order(orderCol, { ascending: !desc });
      if (error) throw error;
      return (data ?? []).map(mapBookingFromRow);
    }
    if (collection === "pets") {
      const { data, error } = await supabase
        .from("pets")
        .select("*")
        .order(orderCol, { ascending: !desc });
      if (error) throw error;
      return (data ?? []).map(mapPetFromRow);
    }
    if (collection === "vaccinations") {
      const { data, error } = await supabase
        .from("vaccinations")
        .select("*")
        .order(orderCol, { ascending: !desc });
      if (error) throw error;
      return (data ?? []).map(mapVaccinationFromRow);
    }
    if (collection === "medOrders") {
      const { data, error } = await supabase
        .from("med_orders")
        .select("*")
        .order(orderCol, { ascending: !desc });
      if (error) throw error;
      return data ?? [];
    }
    return [];
  },

  async insertShared(collection: Collection, data: any) {
    if (collection === "bookings") {
      const { data: inserted, error } = await supabase
        .from("bookings")
        .insert(mapBookingToRow(data))
        .select("*")
        .single();
      if (error) throw error;
      notifyCollection("bookings");
      return mapBookingFromRow(inserted);
    }
    if (collection === "medOrders") {
      const { data: inserted, error } = await supabase
        .from("med_orders")
        .insert(mapMedOrderToRow(data))
        .select("*")
        .single();
      if (error) throw error;
      notifyCollection("medOrders");
      return inserted;
    }
    if (collection === "pets") {
      const { data: inserted, error } = await supabase
        .from("pets")
        .insert(mapPetToRow(data))
        .select("*")
        .single();
      if (error) throw error;
      notifyCollection("pets");
      return mapPetFromRow(inserted);
    }
    if (collection === "vaccinations") {
      const { data: inserted, error } = await supabase
        .from("vaccinations")
        .insert(mapVaccinationToRow(data))
        .select("*")
        .single();
      if (error) throw error;
      notifyCollection("vaccinations");
      return mapVaccinationFromRow(inserted);
    }
    return null;
  },

  async updateShared(collection: Collection, id: string, data: any) {
    if (collection === "bookings") {
      const patch: { updated_at: string; status?: string } = { updated_at: new Date().toISOString() };
      if (data.status !== undefined) patch.status = data.status;
      const { error } = await supabase.from("bookings").update(patch).eq("id", id);
      if (error) throw error;
      notifyCollection("bookings");
      return;
    }
    if (collection === "pets") {
      const { error } = await supabase
        .from("pets")
        .update({ ...mapPetToRow(data), updated_at: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
      notifyCollection("pets");
      return;
    }
  },

  async deleteShared(collection: Collection, id: string) {
    if (collection === "pets") {
      const { error } = await supabase.from("pets").delete().eq("id", id);
      if (error) throw error;
      notifyCollection("pets");
      notifyCollection("vaccinations");
      return;
    }
    if (collection === "vaccinations") {
      const { error } = await supabase.from("vaccinations").delete().eq("id", id);
      if (error) throw error;
      notifyCollection("vaccinations");
      return;
    }
  },
};