// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut
/* global document */
"use strict";

const DATA = {
  gpu: "NVIDIA RTX PRO 6000 Blackwell Server Edition MIG 2g.48gb",
  cfd: {
    "u_1e-02": {
      f0: 3.4269e-5,
      ux64_max: 0.0074324,
      raw_f32_rel_l2_err: 2.1627e-5,
      delta_f32_rel_l2_err: 3.0088e-6,
      accuracy_gain_x: 7.2,
      mlups_fp64: 607.59,
      mlups_fp32_raw: 6434.32,
      mlups_fp32_delta: 6635.07,
      fp32_over_fp64_speedup: 10.92,
      mass_drift_fp64: 2.855e-14,
      mass_drift_fp32_raw: 5.526e-6,
      mass_drift_fp32_delta: 1.277e-10,
    },
    "u_1e-03": {
      f0: 3.4269e-6,
      ux64_max: 0.00074324,
      raw_f32_rel_l2_err: 0.0001115,
      delta_f32_rel_l2_err: 1.117e-6,
      accuracy_gain_x: 99.8,
      mlups_fp64: 607.53,
      mlups_fp32_raw: 6454.88,
      mlups_fp32_delta: 6644.51,
      fp32_over_fp64_speedup: 10.94,
      mass_drift_fp64: 2.711e-14,
      mass_drift_fp32_raw: 2.516e-6,
      mass_drift_fp32_delta: 4.207e-11,
    },
    "u_1e-04": {
      f0: 3.4269e-7,
      ux64_max: 7.4324e-5,
      raw_f32_rel_l2_err: 0.0031256,
      delta_f32_rel_l2_err: 9.2161e-7,
      accuracy_gain_x: 3391.5,
      mlups_fp64: 607.64,
      mlups_fp32_raw: 6442.04,
      mlups_fp32_delta: 6626.78,
      fp32_over_fp64_speedup: 10.91,
      mass_drift_fp64: 2.737e-14,
      mass_drift_fp32_raw: 6.064e-7,
      mass_drift_fp32_delta: 1.363e-13,
    },
    "u_1e-05": {
      f0: 3.4269e-8,
      ux64_max: 7.4324e-6,
      raw_f32_rel_l2_err: 0.19902,
      delta_f32_rel_l2_err: 2.753e-6,
      accuracy_gain_x: 72293.0,
      mlups_fp64: 607.56,
      mlups_fp32_raw: 6432.77,
      mlups_fp32_delta: 6622.86,
      fp32_over_fp64_speedup: 10.9,
      mass_drift_fp64: 2.684e-14,
      mass_drift_fp32_raw: 6.263e-7,
      mass_drift_fp32_delta: 1.027e-14,
    },
    "u_1e-06": {
      f0: 3.4269e-9,
      ux64_max: 7.4324e-7,
      raw_f32_rel_l2_err: 1.0,
      delta_f32_rel_l2_err: 1.9433e-6,
      accuracy_gain_x: 514583.7,
      mlups_fp64: 607.67,
      mlups_fp32_raw: 6097.66,
      mlups_fp32_delta: 6183.89,
      fp32_over_fp64_speedup: 10.18,
      mass_drift_fp64: 2.263e-14,
      mass_drift_fp32_raw: 3.576e-7,
      mass_drift_fp32_delta: 2.201e-15,
    },
  },
  cfd3050: {
    "u_1e-02": {
      f0: 3.4269e-5,
      ux64_max: 0.0074324,
      raw_f32_rel_l2_err: 2.1627e-5,
      delta_f32_rel_l2_err: 3.0088e-6,
      accuracy_gain_x: 7.2,
      mlups_fp64: 77.34,
      mlups_fp32_raw: 562.4,
      mlups_fp32_delta: 547.75,
      fp32_over_fp64_speedup: 7.08,
      mass_drift_fp64: 2.855e-14,
      mass_drift_fp32_raw: 5.526e-6,
      mass_drift_fp32_delta: 1.277e-10,
    },
    "u_1e-03": {
      f0: 3.4269e-6,
      ux64_max: 0.00074324,
      raw_f32_rel_l2_err: 0.0001115,
      delta_f32_rel_l2_err: 1.117e-6,
      accuracy_gain_x: 99.8,
      mlups_fp64: 86.82,
      mlups_fp32_raw: 537.29,
      mlups_fp32_delta: 531.84,
      fp32_over_fp64_speedup: 6.13,
      mass_drift_fp64: 2.711e-14,
      mass_drift_fp32_raw: 2.516e-6,
      mass_drift_fp32_delta: 4.207e-11,
    },
    "u_1e-04": {
      f0: 3.4269e-7,
      ux64_max: 7.4324e-5,
      raw_f32_rel_l2_err: 0.0031256,
      delta_f32_rel_l2_err: 9.2161e-7,
      accuracy_gain_x: 3391.5,
      mlups_fp64: 87.03,
      mlups_fp32_raw: 593.86,
      mlups_fp32_delta: 515.78,
      fp32_over_fp64_speedup: 5.93,
      mass_drift_fp64: 2.737e-14,
      mass_drift_fp32_raw: 6.064e-7,
      mass_drift_fp32_delta: 1.363e-13,
    },
    "u_1e-05": {
      f0: 3.4269e-8,
      ux64_max: 7.4324e-6,
      raw_f32_rel_l2_err: 0.19902,
      delta_f32_rel_l2_err: 2.753e-6,
      accuracy_gain_x: 72293.0,
      mlups_fp64: 86.59,
      mlups_fp32_raw: 539.96,
      mlups_fp32_delta: 554.61,
      fp32_over_fp64_speedup: 6.4,
      mass_drift_fp64: 2.684e-14,
      mass_drift_fp32_raw: 6.263e-7,
      mass_drift_fp32_delta: 1.027e-14,
    },
    "u_1e-06": {
      f0: 3.4269e-9,
      ux64_max: 7.4324e-7,
      raw_f32_rel_l2_err: 1.0,
      delta_f32_rel_l2_err: 1.9433e-6,
      accuracy_gain_x: 514583.7,
      mlups_fp64: 86.82,
      mlups_fp32_raw: 578.7,
      mlups_fp32_delta: 517.67,
      fp32_over_fp64_speedup: 5.96,
      mass_drift_fp64: 2.263e-14,
      mass_drift_fp32_raw: 3.576e-7,
      mass_drift_fp32_delta: 2.201e-15,
    },
  },
  optics: {
    fp64: {
      steps: 180,
      total_s: 0.399,
      ms_per_iter: 2.217,
      gvoxels_per_s: 0.946,
      max_proj_diff_vs_fp64: 0.0,
      exact_fp64_optics_metrics: {
        voxel_iou: 0.995995,
        far_side_iou: 0.99262,
        void_overcure_rate: 0.0,
        max_void_dose: 0.901036,
        min_target_dose: 0.932961,
        dose_margin: 0.426622,
      },
    },
    fp32_ieee: {
      steps: 180,
      total_s: 0.0731,
      ms_per_iter: 0.406,
      gvoxels_per_s: 5.162,
      max_proj_diff_vs_fp64: 0.000265,
      exact_fp64_optics_metrics: {
        voxel_iou: 0.995995,
        far_side_iou: 0.99262,
        void_overcure_rate: 0.0,
        max_void_dose: 0.901036,
        min_target_dose: 0.932962,
        dose_margin: 0.426622,
      },
    },
    tf32: {
      steps: 180,
      total_s: 0.0688,
      ms_per_iter: 0.382,
      gvoxels_per_s: 5.484,
      max_proj_diff_vs_fp64: 0.015299,
      exact_fp64_optics_metrics: {
        voxel_iou: 0.995997,
        far_side_iou: 0.992625,
        void_overcure_rate: 0.0,
        max_void_dose: 0.901052,
        min_target_dose: 0.932917,
        dose_margin: 0.426527,
      },
    },
    bf16: {
      steps: 180,
      total_s: 0.0513,
      ms_per_iter: 0.285,
      gvoxels_per_s: 7.362,
      max_proj_diff_vs_fp64: 6.15625,
      exact_fp64_optics_metrics: {
        voxel_iou: 0.990006,
        far_side_iou: 0.984822,
        void_overcure_rate: 0.005503,
        max_void_dose: 1.105073,
        min_target_dose: 0.861986,
        dose_margin: 0.234564,
      },
    },
  },
  tipping: {
    fp64: {
      wall_s: 4.0384,
      traj_steps_per_s: 3749017.3,
      r50_collapse_rate: 51.0,
      mean_collapse_prob: 0.79208,
      max_abs_prob_err_vs_fp64: 0.0,
      mean_abs_prob_err_vs_fp64: 0.0,
      false_safe_ramps_p50: 0,
      false_collapse_ramps_p50: 0,
    },
    fp32: {
      wall_s: 4.1846,
      traj_steps_per_s: 3618041.7,
      r50_collapse_rate: 51.0,
      mean_collapse_prob: 0.79208,
      max_abs_prob_err_vs_fp64: 0.0,
      mean_abs_prob_err_vs_fp64: 0.0,
      false_safe_ramps_p50: 0,
      false_collapse_ramps_p50: 0,
    },
    fp16: {
      wall_s: 4.1322,
      traj_steps_per_s: 3663881.0,
      r50_collapse_rate: 51.0,
      mean_collapse_prob: 0.79634,
      max_abs_prob_err_vs_fp64: 0.49,
      mean_abs_prob_err_vs_fp64: 0.00545,
      false_safe_ramps_p50: 0,
      false_collapse_ramps_p50: 0,
    },
    bf16: {
      wall_s: 4.3266,
      traj_steps_per_s: 3499242.1,
      r50_collapse_rate: 57.0,
      mean_collapse_prob: 0.67535,
      max_abs_prob_err_vs_fp64: 1.0,
      mean_abs_prob_err_vs_fp64: 0.11673,
      false_safe_ramps_p50: 12,
      false_collapse_ramps_p50: 0,
    },
  },
  md: {
    fp64: {
      wall_s: 0.9659,
      steps_per_s: 2070.6,
      exploded: false,
      h0: -1494.8658,
      final_rel_energy_drift: 1.235e-5,
      max_rel_energy_drift: 1.4666e-5,
      temp_ratio_kf_over_k0: 0.51978,
      time_reversal_400step_max_pos_err: 1.6673e-14,
    },
    fp32: {
      wall_s: 0.9412,
      steps_per_s: 2124.8,
      exploded: false,
      h0: -1494.8658,
      final_rel_energy_drift: 1.9264e-5,
      max_rel_energy_drift: 1.9264e-5,
      temp_ratio_kf_over_k0: 0.52098,
      time_reversal_400step_max_pos_err: 1.8773e-5,
    },
    fp16: {
      wall_s: 0.9282,
      steps_per_s: 2154.6,
      exploded: false,
      h0: -1494.8684,
      final_rel_energy_drift: 0.00022779,
      max_rel_energy_drift: 0.0015073,
      temp_ratio_kf_over_k0: 0.58196,
      time_reversal_400step_max_pos_err: 0.15547,
    },
    bf16: {
      wall_s: 0.9756,
      steps_per_s: 2050.1,
      exploded: false,
      h0: -1494.001,
      final_rel_energy_drift: 1.2079,
      max_rel_energy_drift: 1.2079,
      temp_ratio_kf_over_k0: 10.67534,
      time_reversal_400step_max_pos_err: 0.23438,
    },
  },
  crystal: {
    fp64: {
      initial_force_max_abs_err_vs_fp64: 1.3642e-12,
      relaxed_400step_reported_fmax: 3.3611e-12,
      relaxed_400step_true_fp64_fmax: 2.9993e-12,
      closed_loop_work_abs: 6.8869e-11,
    },
    fp32_elemwise: {
      initial_force_max_abs_err_vs_fp64: 0.00065746,
      relaxed_400step_reported_fmax: 0.0015811,
      relaxed_400step_true_fp64_fmax: 0.0016776,
      closed_loop_work_abs: 1.8311e-6,
    },
    tf32_matmul: {
      initial_force_max_abs_err_vs_fp64: 0.66127,
      relaxed_400step_reported_fmax: 0.0014868,
      relaxed_400step_true_fp64_fmax: 0.72213,
      closed_loop_work_abs: 2.1973e-6,
    },
    bf16_matmul: {
      initial_force_max_abs_err_vs_fp64: 65.424,
      relaxed_400step_reported_fmax: 83.286,
      relaxed_400step_true_fp64_fmax: 75.72,
      closed_loop_work_abs: 0.496,
    },
  },
  lindblad: {
    rk4_fp64_ref: {
      trace_err: 0.0,
      hermiticity_err: 0.0,
      min_eigenvalue: 1.3078e-7,
      negative_eig_mass: 0.0,
      frob_err_vs_fp64_rk4: 0.0,
      wall_ms: 729.98,
      steps: 400,
    },
    rk4_fp32_ieee: {
      trace_err: 2.5175e-7,
      hermiticity_err: 0.0,
      min_eigenvalue: 1.3078e-7,
      negative_eig_mass: 0.0,
      frob_err_vs_fp64_rk4: 1.8443e-7,
      wall_ms: 763.96,
      steps: 400,
    },
    rk4_tf32: {
      trace_err: 0.00043369,
      hermiticity_err: 0.0,
      min_eigenvalue: 1.3096e-7,
      negative_eig_mass: 0.0,
      frob_err_vs_fp64_rk4: 0.00029508,
      wall_ms: 564.51,
      steps: 400,
    },
    rk4_fp16: {
      trace_err: 0.00088578,
      hermiticity_err: 0.0,
      min_eigenvalue: -5.8548e-8,
      negative_eig_mass: 5.8548e-8,
      frob_err_vs_fp64_rk4: 0.0015783,
      wall_ms: 679.57,
      steps: 400,
    },
    rk4_bf16: {
      trace_err: 0.006382,
      hermiticity_err: 0.0,
      min_eigenvalue: -0.00077395,
      negative_eig_mass: 0.00086631,
      frob_err_vs_fp64_rk4: 0.026257,
      wall_ms: 671.14,
      steps: 400,
    },
    euler_fp64_dt005: {
      trace_err: 2.2204e-16,
      hermiticity_err: 0.0,
      min_eigenvalue: -5.6353e-5,
      negative_eig_mass: 5.6353e-5,
      frob_err_vs_fp64_rk4: 0.033879,
      wall_ms: 120.79,
      steps: 400,
    },
    euler_fp64_dt020: {
      trace_err: 4.4409e-16,
      hermiticity_err: 0.0,
      min_eigenvalue: -2620.6,
      negative_eig_mass: 2664.1,
      frob_err_vs_fp64_rk4: 3706.2,
      wall_ms: 30.39,
      steps: 100,
    },
    kraus_cptp_fp32: {
      trace_err: 3.3668e-8,
      hermiticity_err: 1.4851e-6,
      min_eigenvalue: 1.334e-7,
      negative_eig_mass: 0.0,
      frob_err_vs_fp64_rk4: 0.0022361,
      wall_ms: 162.37,
      steps: 400,
    },
    kraus_cptp_bf16: {
      trace_err: 0.0023206,
      hermiticity_err: 0.049745,
      min_eigenvalue: -0.0066082,
      negative_eig_mass: 0.016462,
      frob_err_vs_fp64_rk4: 0.28742,
      wall_ms: 134.69,
      steps: 400,
    },
  },
  erasure: {
    d3: { blind_p_L: 0.027115, erasure_aware_p_L: 0.00756, suppression_x: 3.59 },
    d5: { blind_p_L: 0.008065, erasure_aware_p_L: 0.000695, suppression_x: 11.6 },
    d7: { blind_p_L: 0.002675, erasure_aware_p_L: 6e-5, suppression_x: 44.58 },
    d9: { blind_p_L: 0.00079, erasure_aware_p_L: 7.5e-6, suppression_x: 105.33 },
    d11: { blind_p_L: 0.00026, erasure_aware_p_L: 0.0, suppression_x: 260000000.71 },
  },
  federated: {
    fedavg_sample_weighted: {
      global_auroc: 0.6474,
      global_ece: 0.0877,
      worst_site_auroc: 0.4364,
      worst_site_ece: 0.2693,
      worst_site_sens_at_05: 0.0541,
      per_site: {
        urban_1: { auroc: 0.8018, ece: 0.1157, sens_at_05: 0.1685 },
        urban_2: { auroc: 0.8065, ece: 0.1097, sens_at_05: 0.1262 },
        urban_3: { auroc: 0.8286, ece: 0.1195, sens_at_05: 0.2 },
        specialty_1: { auroc: 0.5118, ece: 0.1998, sens_at_05: 0.075 },
        specialty_2: { auroc: 0.4364, ece: 0.2693, sens_at_05: 0.0541 },
      },
    },
    fedavg_equal_site: {
      global_auroc: 0.7256,
      global_ece: 0.1006,
      worst_site_auroc: 0.6886,
      worst_site_ece: 0.2033,
      worst_site_sens_at_05: 0.1413,
      per_site: {
        urban_1: { auroc: 0.6966, ece: 0.0948, sens_at_05: 0.1413 },
        urban_2: { auroc: 0.7239, ece: 0.117, sens_at_05: 0.2136 },
        urban_3: { auroc: 0.6886, ece: 0.1176, sens_at_05: 0.2526 },
        specialty_1: { auroc: 0.8384, ece: 0.2033, sens_at_05: 0.1437 },
        specialty_2: { auroc: 0.7022, ece: 0.1365, sens_at_05: 0.3243 },
      },
    },
    fedprox_equal_site: {
      global_auroc: 0.7221,
      global_ece: 0.1018,
      worst_site_auroc: 0.6861,
      worst_site_ece: 0.1891,
      worst_site_sens_at_05: 0.1196,
      per_site: {
        urban_1: { auroc: 0.6942, ece: 0.1021, sens_at_05: 0.1196 },
        urban_2: { auroc: 0.7218, ece: 0.1162, sens_at_05: 0.199 },
        urban_3: { auroc: 0.6861, ece: 0.1211, sens_at_05: 0.2211 },
        specialty_1: { auroc: 0.8353, ece: 0.1891, sens_at_05: 0.125 },
        specialty_2: { auroc: 0.6996, ece: 0.1451, sens_at_05: 0.2853 },
      },
    },
  },
  dpsgd: {
    fp64: {
      samples: 16384,
      clip_C: 1.0,
      sq_norm_overflow_zeroed_count: 0,
      sq_norm_overflow_frac: 0.0,
      sensitivity_bound_violation_frac: 0.0,
      max_true_clipped_norm: 1.0,
      sensitivity_inflation_x: 1.0,
      batch_mean_rel_l2_err: 2.305e-16,
    },
    fp32: {
      samples: 16384,
      clip_C: 1.0,
      sq_norm_overflow_zeroed_count: 0,
      sq_norm_overflow_frac: 0.0,
      sensitivity_bound_violation_frac: 0.0,
      max_true_clipped_norm: 1.0,
      sensitivity_inflation_x: 1.0,
      batch_mean_rel_l2_err: 3.094e-7,
    },
    fp16: {
      samples: 16384,
      clip_C: 1.0,
      sq_norm_overflow_zeroed_count: 0,
      sq_norm_overflow_frac: 0.0,
      sensitivity_bound_violation_frac: 0.29724,
      max_true_clipped_norm: 1.000882,
      sensitivity_inflation_x: 1.000882,
      batch_mean_rel_l2_err: 0.0004087,
    },
    bf16: {
      samples: 16384,
      clip_C: 1.0,
      sq_norm_overflow_zeroed_count: 0,
      sq_norm_overflow_frac: 0.0,
      sensitivity_bound_violation_frac: 0.30042,
      max_true_clipped_norm: 1.006493,
      sensitivity_inflation_x: 1.006493,
      batch_mean_rel_l2_err: 0.0034183,
    },
  },
  burgers: {
    T_10: {
      fp64: {
        wall_ms: 8.47,
        finite: true,
        grad_u0_rel_l2_err: 0.0,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0,
        grad_nu_sign_preserved: true,
      },
      fp32: {
        wall_ms: 10.81,
        finite: true,
        grad_u0_rel_l2_err: 1.7443e-7,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 1.1709e-7,
        grad_nu_sign_preserved: true,
      },
      fp16: {
        wall_ms: 11.43,
        finite: true,
        grad_u0_rel_l2_err: 0.0040503,
        grad_u0_cosine_sim: 0.999993,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0002915,
        grad_nu_sign_preserved: true,
      },
      bf16: {
        wall_ms: 9.55,
        finite: true,
        grad_u0_rel_l2_err: 0.046241,
        grad_u0_cosine_sim: 0.998931,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0014974,
        grad_nu_sign_preserved: true,
      },
    },
    T_50: {
      fp64: {
        wall_ms: 46.75,
        finite: true,
        grad_u0_rel_l2_err: 0.0,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0,
        grad_nu_sign_preserved: true,
      },
      fp32: {
        wall_ms: 41.11,
        finite: true,
        grad_u0_rel_l2_err: 3.0907e-7,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 8.2137e-8,
        grad_nu_sign_preserved: true,
      },
      fp16: {
        wall_ms: 42.45,
        finite: true,
        grad_u0_rel_l2_err: 0.021483,
        grad_u0_cosine_sim: 0.9998,
        grad_u0_sign_flip_frac: 0.0078,
        grad_nu_rel_err: 0.011231,
        grad_nu_sign_preserved: true,
      },
      bf16: {
        wall_ms: 41.17,
        finite: true,
        grad_u0_rel_l2_err: 0.22629,
        grad_u0_cosine_sim: 0.974815,
        grad_u0_sign_flip_frac: 0.0703,
        grad_nu_rel_err: 0.074039,
        grad_nu_sign_preserved: true,
      },
    },
    T_150: {
      fp64: {
        wall_ms: 117.29,
        finite: true,
        grad_u0_rel_l2_err: 0.0,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0,
        grad_nu_sign_preserved: true,
      },
      fp32: {
        wall_ms: 126.09,
        finite: true,
        grad_u0_rel_l2_err: 3.6088e-7,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 8.5441e-8,
        grad_nu_sign_preserved: true,
      },
      fp16: {
        wall_ms: 144.94,
        finite: true,
        grad_u0_rel_l2_err: 0.043664,
        grad_u0_cosine_sim: 0.999351,
        grad_u0_sign_flip_frac: 0.0156,
        grad_nu_rel_err: 0.036223,
        grad_nu_sign_preserved: true,
      },
      bf16: {
        wall_ms: 126.3,
        finite: true,
        grad_u0_rel_l2_err: 0.51098,
        grad_u0_cosine_sim: 0.885052,
        grad_u0_sign_flip_frac: 0.1797,
        grad_nu_rel_err: 0.43268,
        grad_nu_sign_preserved: true,
      },
    },
    T_300: {
      fp64: {
        wall_ms: 242.61,
        finite: true,
        grad_u0_rel_l2_err: 0.0,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0,
        grad_nu_sign_preserved: true,
      },
      fp32: {
        wall_ms: 228.34,
        finite: true,
        grad_u0_rel_l2_err: 6.5538e-7,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 3.9621e-7,
        grad_nu_sign_preserved: true,
      },
      fp16: {
        wall_ms: 238.63,
        finite: true,
        grad_u0_rel_l2_err: 0.10813,
        grad_u0_cosine_sim: 0.996173,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.10297,
        grad_nu_sign_preserved: true,
      },
      bf16: {
        wall_ms: 227.96,
        finite: true,
        grad_u0_rel_l2_err: 0.7718,
        grad_u0_cosine_sim: 0.637061,
        grad_u0_sign_flip_frac: 0.3047,
        grad_nu_rel_err: 0.39401,
        grad_nu_sign_preserved: true,
      },
    },
    T_500: {
      fp64: {
        wall_ms: 486.22,
        finite: true,
        grad_u0_rel_l2_err: 0.0,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 0.0,
        grad_nu_sign_preserved: true,
      },
      fp32: {
        wall_ms: 365.97,
        finite: true,
        grad_u0_rel_l2_err: 1.6349e-6,
        grad_u0_cosine_sim: 1.0,
        grad_u0_sign_flip_frac: 0.0,
        grad_nu_rel_err: 8.7346e-7,
        grad_nu_sign_preserved: true,
      },
      fp16: {
        wall_ms: 426.71,
        finite: true,
        grad_u0_rel_l2_err: 0.14208,
        grad_u0_cosine_sim: 0.997059,
        grad_u0_sign_flip_frac: 0.0156,
        grad_nu_rel_err: 0.046149,
        grad_nu_sign_preserved: true,
      },
      bf16: {
        wall_ms: 468.89,
        finite: true,
        grad_u0_rel_l2_err: 0.97383,
        grad_u0_cosine_sim: 0.231426,
        grad_u0_sign_flip_frac: 0.5078,
        grad_nu_rel_err: 0.1891,
        grad_nu_sign_preserved: true,
      },
    },
  },
  neuralOde: {
    T_40: {
      fp64: {
        wall_ms: 41.72,
        finite: true,
        grad_rel_l2_err: 0.0,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp32_ieee: {
        wall_ms: 137.09,
        finite: true,
        grad_rel_l2_err: 3.3446e-7,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      tf32: {
        wall_ms: 40.16,
        finite: true,
        grad_rel_l2_err: 0.000303,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp16: {
        wall_ms: 213.92,
        finite: true,
        grad_rel_l2_err: 0.0036881,
        grad_cosine_sim: 0.999993,
        grad_sign_flip_frac: 0.0001,
      },
      bf16: {
        wall_ms: 170.33,
        finite: true,
        grad_rel_l2_err: 0.034052,
        grad_cosine_sim: 0.99942,
        grad_sign_flip_frac: 0.0024,
      },
    },
    T_120: {
      fp64: {
        wall_ms: 106.08,
        finite: true,
        grad_rel_l2_err: 0.0,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp32_ieee: {
        wall_ms: 147.31,
        finite: true,
        grad_rel_l2_err: 5.6127e-7,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      tf32: {
        wall_ms: 136.9,
        finite: true,
        grad_rel_l2_err: 0.00051587,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp16: {
        wall_ms: 114.96,
        finite: true,
        grad_rel_l2_err: 0.0062307,
        grad_cosine_sim: 0.999981,
        grad_sign_flip_frac: 0.0,
      },
      bf16: {
        wall_ms: 125.34,
        finite: true,
        grad_rel_l2_err: 0.083936,
        grad_cosine_sim: 0.997359,
        grad_sign_flip_frac: 0.0066,
      },
    },
    T_240: {
      fp64: {
        wall_ms: 231.82,
        finite: true,
        grad_rel_l2_err: 0.0,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp32_ieee: {
        wall_ms: 321.07,
        finite: true,
        grad_rel_l2_err: 8.3161e-7,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      tf32: {
        wall_ms: 233.22,
        finite: true,
        grad_rel_l2_err: 0.00071361,
        grad_cosine_sim: 1.0,
        grad_sign_flip_frac: 0.0,
      },
      fp16: {
        wall_ms: 226.74,
        finite: true,
        grad_rel_l2_err: 0.010025,
        grad_cosine_sim: 0.99995,
        grad_sign_flip_frac: 0.0,
      },
      bf16: {
        wall_ms: 234.34,
        finite: true,
        grad_rel_l2_err: 0.3014,
        grad_cosine_sim: 0.972486,
        grad_sign_flip_frac: 0.0114,
      },
    },
  },
};

const TABS = [
  { id: "cfd", label: "1. 3D D3Q19 CFD" },
  { id: "optics", label: "2. 3D Light-Sheet Optics" },
  { id: "causal", label: "3. R-Tipping & Causality" },
  { id: "qec", label: "4. Rydberg Lindblad & QEC" },
  { id: "md", label: "5. MD NVE & Crystal TF32" },
  { id: "clinical", label: "6. Federated Clinical & DP-SGD" },
  { id: "adjoint", label: "7. Differentiable Adjoints" },
];

let activeTab = "cfd";
let cfdSpeed = "u_1e-06";
let opticsPrec = "bf16";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = String(text);
  return node;
}

function makeStat(label, value, tone) {
  const box = el("div", "stat");
  box.appendChild(el("div", "name", label));
  const num = el("div", tone ? `num ${tone}` : "num", value);
  box.appendChild(num);
  return box;
}

function makeTable(headers, rows) {
  const table = el("table", "trace-table");
  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  for (const h of headers) {
    hr.appendChild(el("th", "", h));
  }
  thead.appendChild(hr);
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  for (const row of rows) {
    const tr = document.createElement("tr");
    for (const cell of row) {
      if (cell && typeof cell === "object" && "text" in cell) {
        tr.appendChild(el("td", cell.cls || "", cell.text));
      } else {
        tr.appendChild(el("td", "", cell));
      }
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  return table;
}

function fmtExp(x) {
  if (x === 0) return "0.0";
  return Number(x).toExponential(2);
}

function renderTabs() {
  const bar = document.getElementById("atlasTabs");
  if (!bar) return;
  const buttons = TABS.map((t) => {
    const btn = el("button", t.id === activeTab ? "btn primary" : "btn", t.label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(t.id === activeTab));
    btn.addEventListener("click", () => {
      activeTab = t.id;
      renderTabs();
      renderPanel();
    });
    return btn;
  });
  bar.replaceChildren(...buttons);
}

function renderPanel() {
  const panel = document.getElementById("atlasPanel");
  if (!panel) return;
  const frag = document.createDocumentFragment();

  if (activeTab === "cfd") {
    frag.appendChild(
      el("h2", "", "3D D3Q19 Lattice-Boltzmann Perturbation (delta-f) on Blackwell sm_120"),
    );
    frag.appendChild(
      el(
        "p",
        "",
        "96 x 48 x 48 Kolmogorov shear flow over 400 steps in NVIDIA Warp 1.20.1. Storing g_i = f_i - w_i removes the O(1) rest-weight floor in float32.",
      ),
    );
    const bar = el("div", "presets");
    for (const key of Object.keys(DATA.cfd)) {
      const b = el("button", key === cfdSpeed ? "btn primary" : "btn", key);
      b.type = "button";
      b.addEventListener("click", () => {
        cfdSpeed = key;
        renderPanel();
      });
      bar.appendChild(b);
    }
    frag.appendChild(bar);
    const r = DATA.cfd[cfdSpeed];
    const r3050 = DATA.cfd3050[cfdSpeed];
    const grid = el("div", "stats-grid");
    grid.appendChild(makeStat("Raw fp32 Vel Rel L2 Err", fmtExp(r.raw_f32_rel_l2_err), "v-null"));
    grid.appendChild(makeStat("delta-f fp32 Rel L2 Err", fmtExp(r.delta_f32_rel_l2_err), "v-true"));
    grid.appendChild(
      makeStat("Accuracy Gain", `${Number(r.accuracy_gain_x).toLocaleString()}x`, "v-true"),
    );
    grid.appendChild(
      makeStat(
        "Blackwell delta-f Speed",
        `${r.mlups_fp32_delta.toFixed(1)} MLUPS (${r.fp32_over_fp64_speedup}x fp64)`,
        "v-true",
      ),
    );
    frag.appendChild(grid);
    frag.appendChild(
      makeTable(
        ["GPU", "Raw fp32 Err", "delta-f fp32 Err", "delta-f Mass Drift", "delta-f MLUPS"],
        [
          [
            "RTX PRO 6000 Blackwell (sm_120)",
            { text: fmtExp(r.raw_f32_rel_l2_err), cls: "v-null" },
            { text: fmtExp(r.delta_f32_rel_l2_err), cls: "v-true" },
            fmtExp(r.mass_drift_fp32_delta),
            `${r.mlups_fp32_delta.toFixed(1)} (${r.fp32_over_fp64_speedup}x fp64)`,
          ],
          [
            "GeForce RTX 3050 (sm_86)",
            { text: fmtExp(r3050.raw_f32_rel_l2_err), cls: "v-null" },
            { text: fmtExp(r3050.delta_f32_rel_l2_err), cls: "v-true" },
            fmtExp(r3050.mass_drift_fp32_delta),
            `${r3050.mlups_fp32_delta.toFixed(1)} (${r3050.fp32_over_fp64_speedup}x fp64)`,
          ],
        ],
      ),
    );
  } else if (activeTab === "optics") {
    frag.appendChild(
      el("h2", "", "3D 128 x 128 x 128 Dual-Color Light-Sheet Inverse Dose Optimizer"),
    );
    frag.appendChild(
      el(
        "p",
        "",
        "2,097,152 voxels optimized for 180 FISTA steps on Blackwell sm_120 and audited under exact fp64 optics. Aggregate IoU stays 99.0% in bf16 while internal micro-channels silently clog.",
      ),
    );
    const bar = el("div", "presets");
    for (const key of Object.keys(DATA.optics)) {
      const b = el("button", key === opticsPrec ? "btn primary" : "btn", key);
      b.type = "button";
      b.addEventListener("click", () => {
        opticsPrec = key;
        renderPanel();
      });
      bar.appendChild(b);
    }
    frag.appendChild(bar);
    const rec = DATA.optics[opticsPrec];
    const m = rec.exact_fp64_optics_metrics;
    const bad = m.void_overcure_rate > 0;
    const grid = el("div", "stats-grid");
    grid.appendChild(
      makeStat(
        "180-Step Solve Time",
        `${(rec.total_s * 1000).toFixed(1)} ms (${rec.gvoxels_per_s} Gvox/s)`,
      ),
    );
    grid.appendChild(makeStat("Overall Voxel IoU", `${(m.voxel_iou * 100).toFixed(2)}%`, "v-true"));
    grid.appendChild(
      makeStat("Max Void Dose (< 1.0 safe)", m.max_void_dose.toFixed(3), bad ? "v-null" : "v-true"),
    );
    grid.appendChild(
      makeStat(
        "Void Overcure Rate",
        `${(m.void_overcure_rate * 100).toFixed(2)}%`,
        bad ? "v-null" : "v-true",
      ),
    );
    frag.appendChild(grid);
    frag.appendChild(
      makeTable(
        ["Precision", "Solve ms", "Voxel IoU", "Max Void Dose", "Void Overcure", "Projector Err"],
        Object.entries(DATA.optics).map(([k, v]) => [
          k,
          `${(v.total_s * 1000).toFixed(1)} ms`,
          `${(v.exact_fp64_optics_metrics.voxel_iou * 100).toFixed(2)}%`,
          {
            text: v.exact_fp64_optics_metrics.max_void_dose.toFixed(3),
            cls: v.exact_fp64_optics_metrics.max_void_dose >= 1.0 ? "v-null" : "v-true",
          },
          {
            text: `${(v.exact_fp64_optics_metrics.void_overcure_rate * 100).toFixed(2)}%`,
            cls: v.exact_fp64_optics_metrics.void_overcure_rate > 0 ? "v-null" : "v-true",
          },
          fmtExp(v.max_abs_proj_err_vs_fp64),
        ]),
      ),
    );
  } else if (activeTab === "causal") {
    frag.appendChild(
      el("h2", "", "10,100-Trajectory Ritchie 3-Bus R-Tipping Ensemble & Causal Reversal"),
    );
    frag.appendChild(
      el(
        "p",
        "",
        "15.1 million RK4 steps on Blackwell sm_120. Native bf16 shifts the critical collapse ramp rate from 51 to 57 (12 false-safe blackout ramps) while running slower than fp64.",
      ),
    );
    frag.appendChild(
      makeTable(
        [
          "Precision",
          "Wall s",
          "r_50 Collapse Rate",
          "Mean Collapse Prob",
          "Max Prob Err",
          "False-Safe Ramps",
        ],
        Object.entries(DATA.tipping).map(([k, r]) => [
          k,
          `${r.wall_s.toFixed(2)} s`,
          r.r50_collapse_rate,
          r.mean_collapse_prob.toFixed(4),
          {
            text: r.max_abs_prob_err_vs_fp64.toFixed(2),
            cls: r.max_abs_prob_err_vs_fp64 > 0.1 ? "v-null" : "v-true",
          },
          { text: r.false_safe_ramps_p50, cls: r.false_safe_ramps_p50 > 0 ? "v-null" : "v-true" },
        ]),
      ),
    );
    frag.appendChild(
      el(
        "div",
        "summary-box",
        "Companion finding in causal-tipping-audit: storing a strictly unidirectional X -> Y system on a 288.15 K baseline in bf16 creates asymmetric ULP quantization that fabricates reverse Granger causality F(Y -> X) = 353.30 (p < 1e-210). Centering dX = X - T0 in bf16 removes the spurious signal (F = 1.41).",
      ),
    );
  } else if (activeTab === "qec") {
    frag.appendChild(
      el("h2", "", "6-Qubit Rydberg Lindblad Positivity & 200,000-Shot Erasure QEC"),
    );
    frag.appendChild(
      el(
        "p",
        "",
        "Forward Euler preserves Tr(rho) = 1 to 4.44e-16 while eigenvalues blow up to -2,620.6. Kraus CPTP in fp32 runs 4.7x faster than RK4 fp32 with zero negative eigenvalues.",
      ),
    );
    frag.appendChild(
      makeTable(
        [
          "Method",
          "Wall ms",
          "|Tr(rho) - 1|",
          "Min Eigenvalue",
          "Hermiticity Err",
          "Frobenius Err",
        ],
        Object.entries(DATA.lindblad).map(([k, r]) => [
          k,
          `${r.wall_ms} ms`,
          fmtExp(r.trace_err),
          { text: fmtExp(r.min_eigenvalue), cls: r.min_eigenvalue < 0 ? "v-null" : "v-true" },
          fmtExp(r.hermiticity_err),
          fmtExp(r.frob_err_vs_fp64_rk4),
        ]),
      ),
    );
    frag.appendChild(el("h3", "", "Neutral-Atom Erasure-Aware vs Blind QEC (200,000 Shots)"));
    frag.appendChild(
      makeTable(
        ["Distance", "Erasure-Blind P_L", "Erasure-Aware MAP P_L", "Suppression"],
        Object.entries(DATA.erasure).map(([d, r]) => [
          d,
          fmtExp(r.blind_p_L),
          { text: fmtExp(r.erasure_aware_p_L), cls: "v-true" },
          {
            text: r.erasure_aware_p_L === 0 ? "> 52x (0 / 200k)" : `${r.suppression_x}x`,
            cls: "v-true",
          },
        ]),
      ),
    );
  } else if (activeTab === "md") {
    frag.appendChild(el("h2", "", "256-Atom Lennard-Jones NVE MD & Sheared Cu Crystal TF32"));
    frag.appendChild(
      el(
        "p",
        "",
        "In 2,000-step Velocity-Verlet NVE MD on Blackwell sm_120, bf16 loses 120.8% total energy (20.5x unphysical heating). On the sheared Cu crystal (orb-models#185), TF32 reports converged fmax = 1.49e-3 while true fp64 residual force remains 0.722 (486x higher).",
      ),
    );
    frag.appendChild(
      makeTable(
        [
          "NVE MD Precision",
          "Wall s",
          "Rel Energy Drift",
          "K_final / K_0",
          "400-Step Time-Rev Err",
        ],
        Object.entries(DATA.md).map(([k, r]) => [
          k,
          `${r.wall_s.toFixed(3)} s`,
          {
            text: fmtExp(r.final_rel_energy_drift),
            cls: r.final_rel_energy_drift > 0.01 ? "v-null" : "v-true",
          },
          {
            text: r.temp_ratio_kf_over_k0.toFixed(3),
            cls: r.temp_ratio_kf_over_k0 > 1.0 ? "v-null" : "v-true",
          },
          fmtExp(r.time_reversal_400step_max_pos_err),
        ]),
      ),
    );
    frag.appendChild(el("h3", "", "Sheared Cu Crystal Relaxation (400 Steps)"));
    frag.appendChild(
      makeTable(
        ["Mode", "Init Force Err", "Reported fmax", "True fp64 fmax", "Closed-Loop Work"],
        Object.entries(DATA.crystal).map(([k, r]) => [
          k,
          fmtExp(r.initial_force_max_abs_err_vs_fp64),
          fmtExp(r.relaxed_400step_reported_fmax),
          {
            text: fmtExp(r.relaxed_400step_true_fp64_fmax),
            cls: r.relaxed_400step_true_fp64_fmax > 0.1 ? "v-null" : "v-true",
          },
          fmtExp(r.closed_loop_work_abs),
        ]),
      ),
    );
  } else if (activeTab === "clinical") {
    frag.appendChild(el("h2", "", "Federated Clinical Non-IID & 16,384-Gradient DP-SGD Clipping"));
    frag.appendChild(
      el(
        "p",
        "",
        "Sample-weighted FedAvg leaves minority specialty hospitals at 0.436 AUROC while urban sites score 0.80 to 0.83. Native bf16 DP-SGD clipping violates ||g_clip||_2 <= C on 30.04% of gradients.",
      ),
    );
    frag.appendChild(
      makeTable(
        ["Strategy", "Global AUROC", "Worst-Site AUROC", "Worst-Site ECE", "Worst-Site Sens@0.5"],
        Object.entries(DATA.federated).map(([k, r]) => [
          k,
          r.global_auroc.toFixed(4),
          {
            text: r.worst_site_auroc.toFixed(4),
            cls: r.worst_site_auroc < 0.55 ? "v-null" : "v-true",
          },
          { text: r.worst_site_ece.toFixed(4), cls: r.worst_site_ece > 0.24 ? "v-null" : "v-true" },
          r.worst_site_sens_at_05.toFixed(4),
        ]),
      ),
    );
    frag.appendChild(
      el("h3", "", "DP-SGD L2-Sensitivity Clipping Audit (16,384 Gradients, C = 1.0)"),
    );
    frag.appendChild(
      makeTable(
        [
          "Precision",
          "Samples Violating ||g_clip||_2 > C",
          "Max True Clipped Norm",
          "Batch Mean Rel L2 Err",
        ],
        Object.entries(DATA.dpsgd).map(([k, r]) => [
          k,
          {
            text: `${(r.sensitivity_bound_violation_frac * 100).toFixed(2)}%`,
            cls: r.sensitivity_bound_violation_frac > 0 ? "v-null" : "v-true",
          },
          r.max_true_clipped_norm.toFixed(6),
          fmtExp(r.batch_mean_rel_l2_err),
        ]),
      ),
    );
  } else if (activeTab === "adjoint") {
    frag.appendChild(el("h2", "", "Differentiable PDE & Neural ODE Adjoint Gradient Horizon"));
    frag.appendChild(
      el(
        "p",
        "",
        "Unrolling 500 viscous Burgers PDE steps stays 100% finite in bf16 while reverse-mode gradients reach 97.4% L2 error, 0.231 cosine similarity, and 50.8% sign flips (and run slower than fp32).",
      ),
    );
    frag.appendChild(
      makeTable(
        [
          "Burgers Horizon",
          "fp32 Rel L2 Err",
          "fp16 Rel Err (Sign Flips)",
          "bf16 Rel Err (Cosine / Sign Flips)",
          "bf16 vs fp32 ms",
        ],
        Object.entries(DATA.burgers).map(([h, r]) => [
          h,
          { text: fmtExp(r.fp32.grad_u0_rel_l2_err), cls: "v-true" },
          `${(r.fp16.grad_u0_rel_l2_err * 100).toFixed(2)}% (${(r.fp16.grad_u0_sign_flip_frac * 100).toFixed(1)}%)`,
          {
            text: `${(r.bf16.grad_u0_rel_l2_err * 100).toFixed(1)}% (cos ${r.bf16.grad_u0_cosine_sim.toFixed(3)}, ${(r.bf16.grad_u0_sign_flip_frac * 100).toFixed(1)}% flips)`,
            cls: r.bf16.grad_u0_sign_flip_frac > 0.1 ? "v-null" : "v-true",
          },
          `${r.bf16.wall_ms} vs ${r.fp32.wall_ms} ms`,
        ]),
      ),
    );
    frag.appendChild(el("h3", "", "64-Dim RK4 Neural ODE Adjoint Gradient"));
    frag.appendChild(
      makeTable(
        ["ODE Horizon", "fp32_ieee Err", "TF32 Err", "fp16 Err", "bf16 Err (Cosine / Flips)"],
        Object.entries(DATA.neuralOde).map(([h, r]) => [
          h,
          { text: fmtExp(r.fp32_ieee.grad_rel_l2_err), cls: "v-true" },
          fmtExp(r.tf32.grad_rel_l2_err),
          `${(r.fp16.grad_rel_l2_err * 100).toFixed(2)}%`,
          {
            text: `${(r.bf16.grad_rel_l2_err * 100).toFixed(1)}% (cos ${r.bf16.grad_cosine_sim.toFixed(3)}, ${(r.bf16.grad_sign_flip_frac * 100).toFixed(1)}%)`,
            cls: r.bf16.grad_rel_l2_err > 0.1 ? "v-null" : "v-true",
          },
        ]),
      ),
    );
  }

  panel.replaceChildren(frag);
}

renderTabs();
renderPanel();
