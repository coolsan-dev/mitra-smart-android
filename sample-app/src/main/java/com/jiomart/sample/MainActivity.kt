package com.jiomart.sample

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.android.material.chip.Chip
import com.jiomart.mitrasmart.*
import com.jiomart.sample.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    // Built-in user IDs — in production these come from the JioMart session
    private val userIds = listOf("U1", "U2", "U3", "U4", "U5", "U6", "U7")
    private val screenTabs = listOf(
        MitraSmartScreen.WIDGET,
        MitraSmartScreen.ORDER,
        MitraSmartScreen.SETUP,
        MitraSmartScreen.NUDGE_D3,
        MitraSmartScreen.NUDGE_D7
    )
    private var activeUserId = "U1"
    private var activeScreen = MitraSmartScreen.WIDGET

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupUserChips()
        setupScreenTabs()
        loadWidget()
    }

    private fun setupUserChips() {
        userIds.forEach { uid ->
            val chip = Chip(this).apply {
                text = uid
                isCheckable = true
                isChecked = uid == activeUserId
                setOnClickListener { switchUser(uid) }
            }
            binding.userChipGroup.addView(chip)
        }
    }

    private fun setupScreenTabs() {
        screenTabs.forEachIndexed { idx, screen ->
            val tab = binding.tabLayout.newTab().setText(screen.displayName)
            binding.tabLayout.addTab(tab)
        }
        binding.tabLayout.addOnTabSelectedListener(object : com.google.android.material.tabs.TabLayout.OnTabSelectedListener {
            override fun onTabSelected(tab: com.google.android.material.tabs.TabLayout.Tab) {
                activeScreen = screenTabs[tab.position]
                binding.mitraWidget.switchScreen(activeScreen)
            }
            override fun onTabUnselected(tab: com.google.android.material.tabs.TabLayout.Tab) {}
            override fun onTabReselected(tab: com.google.android.material.tabs.TabLayout.Tab) {}
        })
    }

    private fun loadWidget() {
        binding.mitraWidget.load(
            MitraSmartConfig(
                userId = activeUserId,
                initialScreen = activeScreen,
                onCtaClick = { userId ->
                    // In production: deeplink to Smart Restock flow
                    Toast.makeText(this, "CTA tapped · user=$userId", Toast.LENGTH_SHORT).show()
                    activeScreen = MitraSmartScreen.SETUP
                    binding.tabLayout.getTabAt(screenTabs.indexOf(MitraSmartScreen.SETUP))?.select()
                    binding.mitraWidget.switchScreen(MitraSmartScreen.SETUP)
                },
                onNavigate = { screen, userId ->
                    activeScreen = screen
                    binding.tabLayout.getTabAt(screenTabs.indexOf(screen))?.select()
                    false // let the SDK handle navigation internally
                },
                onScoreChange = { score ->
                    binding.scoreLabel.text = "Mitra Score: $score"
                    binding.scoreLabel.visibility = View.VISIBLE
                }
            )
        )
    }

    private fun switchUser(userId: String) {
        activeUserId = userId
        binding.mitraWidget.switchUser(userId)
    }

    override fun onDestroy() {
        super.onDestroy()
        binding.mitraWidget.destroy()
    }
}
