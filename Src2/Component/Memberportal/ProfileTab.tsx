import React from "react";

type Membership = {
  type: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Expired";
};

interface MemberData {
  name?: string;
  memberId?: string;
  photo?: string;
  id?: string;
  [key: string]: any;
}

interface ProfileTabProps {
  memberData?: MemberData | null;
  loading?: boolean;
  error?: string | null;
}

const memberships: Membership[] = [
  {
    type: "عضوية ذهبية",
    startDate: "15 يونيو 2023",
    endDate: "15 ديسمبر 2023",
    status: "Active",
  },
  {
    type: "عضوية فضية",
    startDate: "10 يناير 2023",
    endDate: "10 يونيو 2023",
    status: "Expired",
  },
];

const ProfileTab = ({ memberData = null, loading = false, error = null }: ProfileTabProps) => {
  const [localMemberData, setLocalMemberData] = React.useState<MemberData | null>(memberData);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editForm, setEditForm] = React.useState({
    phone: "",
    age: "",
    healthStatus: "",
    occupation: "",
    fitnessInterests: "",
  });
  const [photoPreview, setPhotoPreview] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    setLocalMemberData(memberData);
  }, [memberData]);

  const getInitials = (name: string | undefined): string => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getMemberId = (): string => {
    if (!localMemberData) return "N/A";
    return (
      localMemberData.memberId ||
      localMemberData.id ||
      localMemberData.member_id ||
      "N/A"
    );
  };

  const getMemberName = (): string => {
    if (!localMemberData) return "Member";
    return localMemberData.name || "Member";
  };

  const getMemberPhoto = (): string | undefined => {
    if (!localMemberData) return undefined;
    if (photoPreview) return photoPreview;
    return (
      localMemberData.photo ||
      (localMemberData as any).photoUrl ||
      (localMemberData as any).photo_url ||
      (localMemberData as any).image ||
      (localMemberData as any).avatar
    );
  };

  const translateStatus = (status: Membership["status"]): string =>
    status === "Active" ? "سارية" : "منتهية";

  const handleStartEdit = () => {
    setEditForm({
      phone:
        (localMemberData as any)?.phone ||
        (localMemberData as any)?.phoneNumber ||
        "",
      age: localMemberData?.age ? String(localMemberData.age) : "",
      healthStatus:
        (localMemberData as any)?.healthStatus ||
        (localMemberData as any)?.health_status ||
        "",
      occupation: (localMemberData as any)?.occupation || "",
      fitnessInterests:
        (localMemberData as any)?.fitnessInterests ||
        (localMemberData as any)?.fitness_interests ||
        "",
    });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setPhotoPreview(undefined);
  };

  const handleSave = () => {
    setLocalMemberData((prev) => {
      const base: MemberData = prev || {};
      const currentPhoto =
        photoPreview ||
        base.photo ||
        (base as any).photoUrl ||
        (base as any).photo_url ||
        (base as any).image ||
        (base as any).avatar;

      return {
        ...base,
        phone: editForm.phone,
        phoneNumber: editForm.phone,
        age: editForm.age,
        healthStatus: editForm.healthStatus,
        health_status: editForm.healthStatus,
        occupation: editForm.occupation,
        fitnessInterests: editForm.fitnessInterests,
        fitness_interests: editForm.fitnessInterests,
        photo: currentPhoto,
      };
    });
    setIsEditing(false);
  };

  const handleInputChange = (
    field: keyof typeof editForm,
    value: string
  ) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePhotoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  return (
    <div id="profile" className="space-y-6" dir="rtl">
      {/* Personal Information Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            المعلومات الشخصية
          </h2>
          <div className="flex items-center gap-2">
            {isEditing && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-2 rounded-md text-sm transition shadow-sm"
              >
                إلغاء
              </button>
            )}
            <button
              type="button"
              onClick={isEditing ? handleSave : handleStartEdit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm transition shadow-sm"
            >
              {isEditing ? "حفظ التغييرات" : "تعديل الملف الشخصي"}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {loading ? (
            <div className="w-28 h-28 rounded-full bg-gray-200 border-4 border-gray-300 animate-pulse"></div>
          ) : getMemberPhoto() ? (
            <div className="relative">
              <img
                src={getMemberPhoto()}
                alt={getMemberName()}
                className="w-28 h-28 rounded-full border-4 border-gray-300 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    const fallback = parent.querySelector('.profile-photo-fallback') as HTMLElement;
                    if (fallback) fallback.style.display = "flex";
                  }
                }}
              />
              <div className="w-28 h-28 rounded-full bg-gray-200 border-4 border-gray-300 hidden profile-photo-fallback items-center justify-center text-gray-500 font-bold text-2xl absolute top-0 left-0">
                {getInitials(getMemberName())}
              </div>
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-white bg-opacity-90 text-xs px-2 py-1 rounded-md shadow cursor-pointer">
                  تغيير الصورة
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </label>
              )}
            </div>
          ) : (
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gray-200 border-4 border-gray-300 flex items-center justify-center text-gray-500 font-bold text-2xl">
                {getInitials(getMemberName())}
              </div>
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-white bg-opacity-90 text-xs px-2 py-1 rounded-md shadow cursor-pointer">
                  إضافة صورة
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </label>
              )}
            </div>
          )}

          <div className="text-gray-700 space-y-1 text-right">
            {loading ? (
              <>
                <h3 className="text-lg font-bold animate-pulse bg-gray-200 h-6 w-32 rounded mb-2"></h3>
                <p className="animate-pulse bg-gray-200 h-4 w-48 rounded mb-1"></p>
                <p className="animate-pulse bg-gray-200 h-4 w-40 rounded mb-1"></p>
                <p className="animate-pulse bg-gray-200 h-4 w-36 rounded mb-1"></p>
                <p className="animate-pulse bg-gray-200 h-4 w-24 rounded"></p>
              </>
            ) : error ? (
              <>
                <h3 className="text-lg font-bold">العضو</h3>
                <p className="text-red-600">خطأ: {error}</p>
              </>
            ) : (
              <>
                <h3 className="text-lg font-bold">{getMemberName()}</h3>
                <p>
                  رقم العضوية: <span className="font-medium">{getMemberId()}</span>
                </p>
                <p>
                  البريد الإلكتروني: <span className="font-medium">{(localMemberData as any)?.email || "غير متاح"}</span>
                </p>
                <p>
                  رقم الهاتف:{" "}
                  {isEditing ? (
                    <input
                      type="tel"
                      className="border border-gray-300 rounded px-2 py-1 text-sm w-48 text-right"
                      value={editForm.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  ) : (
                    <span className="font-medium">
                      {(localMemberData as any)?.phone ||
                        (localMemberData as any)?.phoneNumber ||
                        "+1 (555) 123-4567"}
                    </span>
                  )}
                </p>
                <p>
                  الرقم القومي:{" "}
                  <span className="font-medium">
                    {(localMemberData as any)?.nationalId ||
                      (localMemberData as any)?.national_id ||
                      "123-45-6789"}
                  </span>
                </p>
                <p>
                  العمر:{" "}
                  {isEditing ? (
                    <input
                      type="number"
                      className="border border-gray-300 rounded px-2 py-1 text-sm w-24 text-right"
                      value={editForm.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                    />
                  ) : (
                    <span className="font-medium">
                      {(localMemberData as any)?.age || "32"}
                    </span>
                  )}
                </p>
                <p>
                  الحالة الصحية:{" "}
                  {isEditing ? (
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-2 py-1 text-sm w-48 text-right"
                      value={editForm.healthStatus}
                      onChange={(e) =>
                        handleInputChange("healthStatus", e.target.value)
                      }
                    />
                  ) : (
                    <span className="font-medium">
                      {(localMemberData as any)?.healthStatus ||
                        (localMemberData as any)?.health_status ||
                        "جيدة"}
                    </span>
                  )}
                </p>
                <p>
                  الوظيفة:{" "}
                  {isEditing ? (
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-2 py-1 text-sm w-48 text-right"
                      value={editForm.occupation}
                      onChange={(e) =>
                        handleInputChange("occupation", e.target.value)
                      }
                    />
                  ) : (
                    <span className="font-medium">
                      {(localMemberData as any)?.occupation || "مهندس برمجيات"}
                    </span>
                  )}
                </p>
                <p>
                  اهتمامات اللياقة:{" "}
                  {isEditing ? (
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-2 py-1 text-sm w-64 text-right"
                      value={editForm.fitnessInterests}
                      onChange={(e) =>
                        handleInputChange("fitnessInterests", e.target.value)
                      }
                    />
                  ) : (
                    <span className="font-medium">
                      {(localMemberData as any)?.fitnessInterests ||
                        (localMemberData as any)?.fitness_interests ||
                        "تمارين الأوزان، السباحة"}
                    </span>
                  )}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Membership History Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="border-b pb-4 mb-4">
          <h2 className="text-lg font-semibold text-gray-800 text-right">
            سجل العضويات
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-right">
            <thead>
              <tr className="bg-gray-50 text-gray-700">
                <th className="p-3 font-medium">نوع العضوية</th>
                <th className="p-3 font-medium">تاريخ البدء</th>
                <th className="p-3 font-medium">تاريخ الانتهاء</th>
                <th className="p-3 font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {memberships.map((m, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">{m.type}</td>
                  <td className="p-3">{m.startDate}</td>
                  <td className="p-3">{m.endDate}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
                        m.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {translateStatus(m.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;
export type { ProfileTabProps, MemberData };
